# src/utils/base62.py

BASE62_ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
BASE = len(BASE62_ALPHABET) # 62

def encode(num: int) -> str:
    """Converts an integer ID to a Base62 short string."""
    if num == 0:
        return BASE62_ALPHABET[0]
    
    arr = []
    while num > 0:
        num, rem = divmod(num, BASE)
        arr.append(BASE62_ALPHABET[rem])
    
    arr.reverse()
    return "".join(arr)

def decode(short_code: str) -> int:
    """Converts a Base62 short string back into its integer ID."""
    num = 0
    for char in short_code:
        num = num * BASE + BASE62_ALPHABET.index(char)
    return num