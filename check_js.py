def check_braces(filename):
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    
    braces = []
    brackets = []
    parens = []
    in_string = False
    string_char = None
    escaped = False
    
    i = 0
    while i < len(content):
        char = content[i]
        
        if escaped:
            escaped = False
            i += 1
            continue
            
        if char == '\\':
            escaped = True
            i += 1
            continue
            
        if in_string:
            if char == string_char:
                in_string = False
            i += 1
            continue
            
        if char in ["'", '"', '`']:
            in_string = True
            string_char = char
            i += 1
            continue
            
        # Check comments
        if char == '/' and i + 1 < len(content) and content[i+1] == '/':
            # Line comment, skip to end of line
            while i < len(content) and content[i] != '\n':
                i += 1
            continue
            
        if char == '/' and i + 1 < len(content) and content[i+1] == '*':
            # Block comment, skip to end of block
            i += 2
            while i < len(content) and not (content[i] == '*' and i + 1 < len(content) and content[i+1] == '/'):
                i += 1
            i += 2
            continue
            
        if char == '{':
            braces.append((i, char))
        elif char == '}':
            if braces:
                braces.pop()
            else:
                print(f"Extra '}}' at index {i}, near: {content[max(0, i-50):i+50]}")
        elif char == '[':
            brackets.append((i, char))
        elif char == ']':
            if brackets:
                brackets.pop()
            else:
                print(f"Extra ']' at index {i}, near: {content[max(0, i-50):i+50]}")
        elif char == '(':
            parens.append((i, char))
        elif char == ')':
            if parens:
                parens.pop()
            else:
                print(f"Extra ')' at index {i}, near: {content[max(0, i-50):i+50]}")
        i += 1
                
    if braces:
        print(f"Unmatched '{{' count: {len(braces)}")
        for idx, c in braces[:5]:
            print(f"  Unmatched '{{' near: {content[max(0, idx-50):idx+50]}")
    if brackets:
        print(f"Unmatched '[' count: {len(brackets)}")
        for idx, c in brackets[:5]:
            print(f"  Unmatched '[' near: {content[max(0, idx-50):idx+50]}")
    if parens:
        print(f"Unmatched '(' count: {len(parens)}")
        for idx, c in parens[:5]:
            print(f"  Unmatched '(' near: {content[max(0, idx-50):idx+50]}")
    
    if not braces and not brackets and not parens:
        print("Braces and brackets are perfectly balanced!")

check_braces('app.js')
