import sys
try:
    from PIL import Image
    from collections import Counter
except ImportError:
    import os
    os.system('pip install Pillow')
    from PIL import Image
    from collections import Counter

def get_dominant_colors(image_path, num_colors=5):
    try:
        img = Image.open(image_path)
        img = img.convert('RGB')

        # Resize for faster processing
        img = img.resize((150, 150))

        # Get pixels
        pixels = list(img.getdata())

        # Count colors
        color_counts = Counter(pixels)

        # Group similar colors to get better palette (very naive grouping)
        # For simplicity, we just take the most common colors
        most_common = color_counts.most_common(num_colors)

        print(f"\nPalette for {image_path.split('/')[-1]}:")
        for color, count in most_common:
            hex_color = '#{:02x}{:02x}{:02x}'.format(color[0], color[1], color[2])
            print(f"{hex_color} - rgb{color} - count: {count}")
    except Exception as e:
        print(f"Error processing {image_path}: {e}")

if __name__ == "__main__":
    import glob
    images = glob.glob("/tmp/file_attachments/*.jpg")
    for img in sorted(images):
        get_dominant_colors(img)
