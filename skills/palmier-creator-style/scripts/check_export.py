#!/usr/bin/env python3
"""Read-only export QA. Measurements are not a visual or listening approval."""
import argparse
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys


def run(args, timeout=600):
    return subprocess.run(args, capture_output=True, text=True, timeout=timeout)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('video', type=Path)
    parser.add_argument('--report', required=True, type=Path)
    parser.add_argument('--ffmpeg', default='ffmpeg')
    parser.add_argument('--ffprobe', default='ffprobe')
    args = parser.parse_args()
    for executable in (args.ffmpeg, args.ffprobe):
        if not shutil.which(executable):
            parser.error(f'Executable unavailable: {executable}')
    if not args.video.is_file():
        parser.error(f'Video does not exist: {args.video}')
    if args.video.resolve() == args.report.resolve():
        parser.error('Report must not overwrite the input video')
    probe = run([args.ffprobe, '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(args.video)], 60)
    if probe.returncode:
        print(probe.stderr, file=sys.stderr)
        return 1
    metadata = json.loads(probe.stdout)
    streams = metadata.get('streams', [])
    if not any(s.get('codec_type') == 'video' for s in streams):
        parser.error('Input contains no video stream')
    decode = run([args.ffmpeg, '-v', 'error', '-xerror', '-i', str(args.video), '-map', '0:v:0', '-map', '0:a?', '-f', 'null', '-'])
    black = run([args.ffmpeg, '-hide_banner', '-nostats', '-i', str(args.video), '-map', '0:v:0', '-an', '-vf', 'blackdetect=d=0.08:pix_th=0.10:pic_th=0.98', '-f', 'null', '-'])
    ranges = [dict(zip(('start', 'end', 'duration'), map(float, m))) for m in re.findall(r'black_start:([\d.]+) black_end:([\d.]+) black_duration:([\d.]+)', black.stderr)]
    loudness = None
    loudness_error = None
    if any(s.get('codec_type') == 'audio' for s in streams):
        audio = run([args.ffmpeg, '-hide_banner', '-nostats', '-i', str(args.video), '-map', '0:a:0', '-vn', '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'])
        blocks = re.findall(r'\{\s*"input_i"[\s\S]*?\}', audio.stderr)
        if audio.returncode == 0 and blocks:
            loudness = json.loads(blocks[-1])
        else:
            loudness_error = audio.stderr[-2000:]
    result = {
        'video': str(args.video.resolve()), 'metadata': metadata,
        'decode_ok': decode.returncode == 0, 'decode_errors': decode.stderr.strip(),
        'black_detection_ok': black.returncode == 0, 'black_ranges_for_review': ranges,
        'loudness_first_audio_stream': loudness, 'loudness_error': loudness_error,
        'limitations': 'Review intentional black frames, compositing, timing and caption coverage visually. Loudness is measurement only; listen to the mix. Additional audio streams are not loudness-measured.'
    }
    args.report.parent.mkdir(parents=True, exist_ok=True)
    args.report.write_text(json.dumps(result, indent=2) + '\n')
    print(json.dumps({k: result[k] for k in ('decode_ok', 'black_detection_ok', 'black_ranges_for_review', 'loudness_error')}))
    print(f'Report: {args.report.resolve()}')
    return 0 if decode.returncode == 0 and black.returncode == 0 and loudness_error is None else 1


if __name__ == '__main__':
    try:
        sys.exit(main())
    except subprocess.TimeoutExpired as exc:
        print(f'QA timed out after {exc.timeout}s; no completion claimed.', file=sys.stderr)
        sys.exit(1)
