import re
import os

input_file = "Camnang50systemprompt.md"
output_file = "index.html"

with open(input_file, "r", encoding="utf-8") as f:
    content = f.read()

# Split contents into sections
# We need to find all chapters and techniques
# Format: 
# Chương X: ...
# 🚀 X: ...

lines = content.split('\n')

html_sections = []
sidebar_links = []

current_section = {"type": "intro", "title": "Giới thiệu", "content": ""}
sections = [current_section]

prompt_pattern = re.compile(r'Mẫu Prompt \(Template\):\s*\*?"?(.*?)"?\*?(?=$|\n[A-Z\-\●\○])', re.DOTALL)

for line in lines:
    line_stripped = line.strip()
    if line_stripped.startswith("Chương "):
        current_section = {"type": "chapter", "title": line_stripped, "content": ""}
        sections.append(current_section)
    elif line_stripped.startswith("🚀 "):
        current_section = {"type": "technique", "title": line_stripped, "content": ""}
        sections.append(current_section)
    else:
        current_section["content"] += line + "\n"

# Now format HTML
sidebar_html = ""
main_html = ""

for idx, sec in enumerate(sections):
    sec_id = f"section-{idx}"
    title = sec['title'].strip()
    
    if sec['type'] == 'chapter':
        sidebar_html += f'<div class="mt-6 mb-2 text-sm font-bold text-orange-500 uppercase tracking-wider px-4">{title}</div>\n'
        main_html += f'<h1 id="{sec_id}" class="text-3xl font-bold text-orange-500 mt-12 mb-6 border-b border-gray-700 pb-2">{title}</h1>\n'
    elif sec['type'] == 'technique':
        sidebar_html += f'<a href="#{sec_id}" class="block py-2 px-4 hover:bg-gray-800 hover:text-orange-400 rounded transition-colors text-sm text-gray-300 truncate" title="{title}">{title}</a>\n'
        main_html += f'<h2 id="{sec_id}" class="text-2xl font-semibold text-gray-100 mt-8 mb-4 flex items-center gap-2">{title}</h2>\n'
    else:
        if title == "Giới thiệu":
            main_html += f'<h1 id="{sec_id}" class="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 mb-8">CẨM NANG 50+ SYSTEM PROMPTS</h1>\n'
        sidebar_html += f'<a href="#{sec_id}" class="block py-2 px-4 hover:bg-gray-800 hover:text-orange-400 rounded transition-colors text-sm font-semibold text-white">{title}</a>\n'

    # Process content
    content_text = sec['content']
    
    # Simple markdown-like processing
    # Bold
    content_text = re.sub(r'\*\*(.*?)\*\*', r'<span class="font-bold text-white">\1</span>', content_text)
    
    # Process "Mẫu Prompt" into a copyable block
    def replace_prompt(match):
        prompt_text = match.group(0).replace('Mẫu Prompt (Template):', '').strip()
        # Remove surrounding quotes or asterisks if they exist
        prompt_text = re.sub(r'^[\*\"\'\s]+|[\*\"\'\s]+$', '', prompt_text)
        
        return f"""
        <div class="my-6 bg-gray-950 rounded-lg border border-gray-700 overflow-hidden shadow-lg relative group">
            <div class="bg-gray-800 px-4 py-2 flex justify-between items-center border-b border-gray-700">
                <span class="text-xs font-semibold text-gray-400 uppercase tracking-wider">Mẫu Prompt</span>
                <button onclick="copyToClipboard(this)" class="text-xs bg-gray-700 hover:bg-orange-600 text-white px-3 py-1 rounded transition-colors flex items-center gap-1">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                    <span>Copy</span>
                </button>
            </div>
            <div class="p-4 overflow-x-auto">
                <pre class="text-gray-300 text-sm whitespace-pre-wrap font-mono prompt-content">{prompt_text}</pre>
            </div>
        </div>
        """
        
    content_text = re.sub(r'Mẫu Prompt \(Template\):.*?(?=\n\●|\n\○|\nVí dụ|\nLưu ý|$)', replace_prompt, content_text, flags=re.DOTALL)
    
    # Formats paragraphs and lists
    paragraphs = content_text.split('\n\n')
    for p in paragraphs:
        p = p.strip()
        if not p: continue
        if '<div class="my-6' in p:
            main_html += p + '\n'
        elif p.startswith('●') or p.startswith('-') or p.startswith('○'):
            items = p.split('\n')
            main_html += '<ul class="list-disc list-inside space-y-2 mb-4 text-gray-300">\n'
            for item in items:
                item = re.sub(r'^[\●\-\○]\s*', '', item.strip())
                if item: main_html += f'<li class="pl-2">{item}</li>\n'
            main_html += '</ul>\n'
        else:
            main_html += f'<p class="mb-4 text-gray-300 leading-relaxed">{p}</p>\n'


html_template = f"""<!DOCTYPE html>
<html lang="vi" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cẩm Nang 50+ System Prompts</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        ::-webkit-scrollbar {{
            width: 8px;
            height: 8px;
        }}
        ::-webkit-scrollbar-track {{
            background: #1f2937;
        }}
        ::-webkit-scrollbar-thumb {{
            background: #4b5563;
            border-radius: 4px;
        }}
        ::-webkit-scrollbar-thumb:hover {{
            background: #f97316;
        }}
    </style>
</head>
<body class="bg-gray-900 text-gray-200 h-screen overflow-hidden flex font-sans antialiased">

    <!-- Sidebar -->
    <aside class="w-80 bg-gray-900 border-r border-gray-800 flex flex-col h-full shrink-0 shadow-xl relative z-10">
        <div class="p-6 border-b border-gray-800 bg-gray-900/95 sticky top-0 backdrop-blur">
            <h2 class="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">
                PROMPT LIBRARY
            </h2>
            <p class="text-xs text-gray-500 mt-1">50+ Kỹ thuật Tối ưu AI Agent</p>
        </div>
        <div class="flex-1 overflow-y-auto p-4 space-y-1">
            {sidebar_html}
        </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 h-full overflow-y-auto relative scroll-smooth bg-[#0f1115]">
        <div class="max-w-4xl mx-auto p-8 lg:p-12 pb-32">
            {main_html}
        </div>
        
        <!-- Back to top button -->
        <button onclick="window.scrollTo(0,0)" class="fixed bottom-8 right-8 bg-gray-800 text-orange-500 p-3 rounded-full shadow-lg border border-gray-700 hover:bg-orange-500 hover:text-white transition-all opacity-50 hover:opacity-100">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
        </button>
    </main>

    <!-- Toast Notification -->
    <div id="toast" class="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded shadow-lg transition-opacity duration-300 opacity-0 pointer-events-none z-50 flex items-center gap-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
        <span class="font-medium">Đã copy prompt thành công!</span>
    </div>

    <!-- Scripts -->
    <script>
        function copyToClipboard(button) {{
            const box = button.closest('.group');
            const content = box.querySelector('.prompt-content').innerText;
            
            navigator.clipboard.writeText(content).then(() => {{
                // Show toast
                const toast = document.getElementById('toast');
                toast.classList.remove('opacity-0');
                toast.classList.add('opacity-100');
                
                // Change button appearance temporarily
                const originalContent = button.innerHTML;
                button.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg><span>Đã Copy</span>';
                button.classList.replace('bg-gray-700', 'bg-green-600');
                button.classList.replace('hover:bg-orange-600', 'hover:bg-green-500');
                
                setTimeout(() => {{
                    toast.classList.remove('opacity-100');
                    toast.classList.add('opacity-0');
                    button.innerHTML = originalContent;
                    button.classList.replace('bg-green-600', 'bg-gray-700');
                    button.classList.replace('hover:bg-green-500', 'hover:bg-orange-600');
                }}, 2000);
            }});
        }}
    </script>
</body>
</html>
"""

with open(output_file, "w", encoding="utf-8") as f:
    f.write(html_template)

print(f"Website generated successfully at {{output_file}}")
