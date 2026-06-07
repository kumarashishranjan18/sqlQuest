def check_js_syntax_nested(filename):
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
        
    braces = [] # stack of (line_num, col_num, char)
    brackets = []
    parens = []
    
    # State stacks
    # states: 'code', 'single_string', 'double_string', 'template_string', 'regex', 'line_comment', 'block_comment'
    state_stack = ['code']
    
    i = 0
    line_num = 1
    col_num = 1
    escaped = False
    in_char_class = False
    
    while i < len(content):
        char = content[i]
        current_line = line_num
        current_col = col_num
        
        if char == '\n':
            line_num += 1
            col_num = 1
        else:
            col_num += 1
            
        if escaped:
            escaped = False
            i += 1
            continue
            
        current_state = state_stack[-1]
        
        if current_state == 'line_comment':
            if char == '\n':
                state_stack.pop()
            i += 1
            continue
            
        if current_state == 'block_comment':
            if char == '*' and i + 1 < len(content) and content[i+1] == '/':
                state_stack.pop()
                i += 2
                col_num += 1
                continue
            i += 1
            continue
            
        if current_state == 'single_string':
            if char == '\\':
                escaped = True
            elif char == "'":
                state_stack.pop()
            i += 1
            continue
            
        if current_state == 'double_string':
            if char == '\\':
                escaped = True
            elif char == '"':
                state_stack.pop()
            i += 1
            continue
            
        if current_state == 'template_string':
            if char == '\\':
                escaped = True
            elif char == '$' and i + 1 < len(content) and content[i+1] == '{':
                state_stack.append('code')
                braces.append((current_line, current_col, i + 1, 'template_interpolation'))
                i += 2
                col_num += 1
                continue
            elif char == '`':
                state_stack.pop()
            i += 1
            continue
            
        if current_state == 'regex':
            if char == '\\':
                escaped = True
            elif char == '[':
                in_char_class = True
            elif char == ']':
                in_char_class = False
            elif char == '/' and not in_char_class:
                state_stack.pop()
            i += 1
            continue
            
        # If state is code:
        # Check comments
        if char == '/' and i + 1 < len(content) and content[i+1] == '/':
            state_stack.append('line_comment')
            i += 2
            col_num += 1
            continue
            
        if char == '/' and i + 1 < len(content) and content[i+1] == '*':
            state_stack.append('block_comment')
            i += 2
            col_num += 1
            continue
            
        # Check strings
        if char == "'":
            state_stack.append('single_string')
            i += 1
            continue
        if char == '"':
            state_stack.append('double_string')
            i += 1
            continue
        if char == '`':
            state_stack.append('template_string')
            i += 1
            continue
            
        # Check regex
        if char == '/':
            prev_idx = i - 1
            while prev_idx >= 0 and content[prev_idx].isspace():
                prev_idx -= 1
            prev_char = content[prev_idx] if prev_idx >= 0 else None
            
            if prev_char in [None, '=', '(', ',', ':', '?', '&', '|', '!', '[', '{', ';', '+', '-', '*', '%', '<', '>', 'return']:
                state_stack.append('regex')
                in_char_class = False
                i += 1
                continue
                
        # Parse brackets in code state
        if char == '{':
            braces.append((current_line, current_col, i, 'brace'))
        elif char == '}':
            if braces:
                opened = braces.pop()
                if opened[3] == 'template_interpolation':
                    # We are closing a template string interpolation, so pop the 'code' state to return to 'template_string'
                    if len(state_stack) > 1 and state_stack[-1] == 'code':
                        state_stack.pop()
                    else:
                        print(f"ERROR: Expected 'code' state at end of template interpolation, got: {state_stack}")
            else:
                print(f"ERROR: Unmatched '}}' at line {current_line}, column {current_col} (char {i})")
                print(f"  Context: {content[max(0, i-40):i+40]}")
        elif char == '[':
            brackets.append((current_line, current_col, i))
        elif char == ']':
            if brackets:
                brackets.pop()
            else:
                print(f"ERROR: Unmatched ']' at line {current_line}, column {current_col} (char {i})")
                print(f"  Context: {content[max(0, i-40):i+40]}")
        elif char == '(':
            parens.append((current_line, current_col, i))
        elif char == ')':
            if parens:
                parens.pop()
            else:
                print(f"ERROR: Unmatched ')' at line {current_line}, column {current_col} (char {i})")
                print(f"  Context: {content[max(0, i-40):i+40]}")
                
        i += 1
        
    # Report unmatched
    real_braces = [b for b in braces if b[3] == 'brace']
    if real_braces:
        print(f"\nERROR: {len(real_braces)} unmatched '{{' left open!")
        for line, col, idx, _ in real_braces:
            print(f"  Opened at line {line}, col {col} (char {idx})")
            print(f"    Context: {content[idx:idx+80]}...")
            
    if brackets:
        print(f"\nERROR: {len(brackets)} unmatched '[' left open!")
        for line, col, idx in brackets:
            print(f"  Opened at line {line}, col {col}")
            
    if parens:
        print(f"\nERROR: {len(parens)} unmatched '(' left open!")
        for line, col, idx in parens:
            print(f"  Opened at line {line}, col {col}")
            
    if not real_braces and not brackets and not parens:
        print("\n🎉 Syntax Check: SUCCESS! All brackets, braces, and parens are perfectly balanced!")

check_js_syntax_nested('app.js')
