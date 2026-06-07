import ast
import re

def parse_curriculum_as_python():
    with open('app.js', 'r', encoding='utf-8') as f:
        content = f.read()
        
    start_match = list(re.finditer(r'const CURRICULUM = \[', content))
    if not start_match:
        print("Could not find CURRICULUM array start")
        return
        
    start_idx = start_match[0].end() - 1 # include '['
    
    brackets = 0
    end_idx = -1
    in_string = False
    string_char = None
    escaped = False
    
    i = start_idx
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
            
        if char == '[':
            brackets += 1
        elif char == ']':
            brackets -= 1
            if brackets == 0:
                end_idx = i
                break
        i += 1
        
    if end_idx == -1:
        print("Could not find balanced end of CURRICULUM array")
        return
        
    array_content = content[start_idx:end_idx+1]
    print(f"Extracted CURRICULUM array of length {len(array_content)} characters")
    
    py_code = ""
    i = 0
    in_string = False
    string_char = None
    escaped = False
    
    while i < len(array_content):
        char = array_content[i]
        if escaped:
            py_code += char
            escaped = False
            i += 1
            continue
        if char == '\\':
            py_code += char
            escaped = True
            i += 1
            continue
        if in_string:
            if char == string_char:
                if string_char == '`':
                    py_code += "'''"
                else:
                    py_code += char
                in_string = False
            else:
                py_code += char
            i += 1
            continue
        if char in ["'", '"', '`']:
            if char == '`':
                py_code += "'''"
                in_string = True
                string_char = '`'
            else:
                py_code += char
                in_string = True
                string_char = char
            i += 1
            continue
            
        # Replace comments
        if char == '/' and i + 1 < len(array_content) and array_content[i+1] == '/':
            py_code += '#'
            i += 2
            while i < len(array_content) and array_content[i] != '\n':
                py_code += array_content[i]
                i += 1
            continue
            
        if char == '/' and i + 1 < len(array_content) and array_content[i+1] == '*':
            py_code += ' # '
            i += 2
            while i < len(array_content) and not (array_content[i] == '*' and i + 1 < len(array_content) and array_content[i+1] == '/'):
                if array_content[i] == '\n':
                    py_code += '\n # '
                else:
                    py_code += array_content[i]
                i += 1
            i += 2
            continue
            
        word_match = re.match(r'^[a-zA-Z_][a-zA-Z0-9_]*', array_content[i:])
        if word_match:
            word = word_match.group(0)
            if word == 'true':
                py_code += 'True'
            elif word == 'false':
                py_code += 'False'
            elif word == 'null':
                py_code += 'None'
            else:
                next_idx = i + len(word)
                while next_idx < len(array_content) and array_content[next_idx].isspace():
                    next_idx += 1
                if next_idx < len(array_content) and array_content[next_idx] == ':':
                    py_code += f"'{word}'"
                else:
                    py_code += word
            i += len(word)
            continue
            
        py_code += char
        i += 1
        
    print("Converted array to python format, running AST parse...")
    try:
        ast.parse(py_code)
        print("🎉 AST Parse SUCCESS! The CURRICULUM array has perfectly valid Python/JS structure!")
    except SyntaxError as e:
        print(f"❌ AST Parse ERROR: {e}")
        lines = py_code.split('\n')
        err_line = e.lineno
        print(f"Error at line {err_line}:")
        for idx in range(max(0, err_line-4), min(len(lines), err_line+3)):
            marker = "--> " if idx == err_line-1 else "    "
            print(f"{marker}{idx+1}: {lines[idx]}")

parse_curriculum_as_python()
