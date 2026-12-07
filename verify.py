import json
import argparse
import io
import struct
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageStat

root = Path(__file__).parent
parser = argparse.ArgumentParser()
parser.add_argument('--portrait', action='store_true')
portrait = parser.parse_args().portrait
expected_width, expected_height, expected_fps = (1080, 1920, 60) if portrait else (1280, 720, 24)
prefix = 'portrait-' if portrait else ''
bin_dir = root / 'node_modules/@remotion/compositor-win32-x64-msvc'
video = root / ('out/monokrom-birthday-portrait.mp4' if portrait else 'out/monokrom-birthday-draft.mp4')
metadata = json.loads(subprocess.check_output([
    str(bin_dir / 'ffprobe.exe'), '-v', 'error', '-show_format', '-show_streams',
    '-of', 'json', str(video),
], text=True))
stream = next(s for s in metadata['streams'] if s['codec_type'] == 'video')
assert abs(float(metadata['format']['duration']) - 60) < 0.01
assert (stream['width'], stream['height']) == (expected_width, expected_height)
assert int(stream['nb_frames']) == expected_fps * 60
assert stream['r_frame_rate'] == f'{expected_fps}/1'
subprocess.run([
    str(bin_dir / 'ffmpeg.exe'), '-v', 'error', '-i', str(video),
    '-c:v', 'rawvideo', '-f', 'null', '-',
], check=True)

max_frame_difference = None
if portrait:
    process = subprocess.Popen([
        str(bin_dir / 'ffmpeg.exe'), '-v', 'error', '-i', str(video),
        '-vf', 'scale=144:256', '-c:v', 'png',
        '-f', 'image2pipe', '-',
    ], stdout=subprocess.PIPE)
    previous, count, max_frame_difference = None, 0, 0
    while True:
        signature = process.stdout.read(8)
        if not signature:
            break
        assert signature == b'\x89PNG\r\n\x1a\n', 'Invalid frame signature'
        encoded = bytearray(signature)
        while True:
            header = process.stdout.read(8)
            assert len(header) == 8, 'Incomplete PNG chunk header'
            length = struct.unpack('>I', header[:4])[0]
            payload = process.stdout.read(length + 4)
            assert len(payload) == length + 4, 'Incomplete PNG chunk'
            encoded.extend(header)
            encoded.extend(payload)
            if header[4:] == b'IEND':
                break
        with Image.open(io.BytesIO(encoded)) as decoded:
            current = decoded.convert('L')
        if previous is not None:
            difference = ImageStat.Stat(ImageChops.difference(current, previous)).mean[0]
            max_frame_difference = max(max_frame_difference, difference)
        previous = current
        count += 1
    assert process.wait() == 0
    assert count == 3600
    assert max_frame_difference < 12, 'Abrupt visual change between adjacent frames'

times = [3, 6.5, 7.5, 9, 16, 21.5, 26, 32, 37, 47, 52.5, 56] if portrait else [3, 9, 16, 26, 37, 47, 56]
thumb_width, thumb_height, columns = (360, 640, 3) if portrait else (640, 360, 2)
rows = (len(times) + columns - 1) // columns
sheet = Image.new('RGB', (thumb_width * columns, (thumb_height + 32) * rows), '#f5f0e8')
draw = ImageDraw.Draw(sheet)
font = ImageFont.truetype('C:/Windows/Fonts/arial.ttf', 19)
for index, seconds in enumerate(times):
    target = root / f'out/{prefix}shot-{index + 1:02}.png'
    subprocess.run([
        str(bin_dir / 'ffmpeg.exe'), '-v', 'error', '-ss', str(seconds),
        '-i', str(video), '-frames:v', '1', '-vf', f'scale={thumb_width}:{thumb_height}',
        '-y', str(target),
    ], check=True)
    x, y = (index % columns) * thumb_width, (index // columns) * (thumb_height + 32)
    with Image.open(target) as shot:
        sheet.paste(shot.convert('RGB'), (x, y))
    draw.text((x + 14, y + thumb_height + 5), f'{seconds:g} detik', fill='#262522', font=font)
sheet.save(root / f'out/{prefix}storyboard.jpg', quality=92)
(root / f'out/{prefix}validation.json').write_text(json.dumps({
    'duration_seconds': 60, 'resolution': [expected_width, expected_height], 'fps': expected_fps,
    'frames': expected_fps * 60, 'full_decode': 'passed', 'scene_samples': len(times),
    'audio': 'not supplied', 'photos': 'placeholders',
    'maximum_adjacent_frame_difference': max_frame_difference,
}, indent=2), encoding='utf-8')
print(f'PASS: 60 seconds, {expected_width}x{expected_height}, {expected_fps} fps; full decode; {len(times)} samples.')
if portrait:
    print(f'Maximum adjacent-frame luminance change: {max_frame_difference:.3f}/255.')
