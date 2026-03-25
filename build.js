const fs = require('fs');

const inputFile = 'Camnang50systemprompt.md';
const outputFile = 'index.html';

const content = fs.readFileSync(inputFile, 'utf-8');
const lines = content.split('\n');

const sections = [];
let currentSection = { type: 'intro', title: 'Giới thiệu', content: '' };
sections.push(currentSection);
let inTOC = false;

for (const line of lines) {
    const trimmed = line.trim();
    
    if (trimmed === 'MỤC LỤC') {
        inTOC = true;
        continue;
    }
    
    if (inTOC) {
        // Stop skipping when we hit the real first chapter (which doesn't end with a page number)
        if (trimmed.startsWith('CHƯƠNG MỞ ĐẦU') && !trimmed.match(/\d+$/)) {
            inTOC = false;
            currentSection = { type: 'chapter', title: trimmed, content: '' };
            sections.push(currentSection);
        }
        continue;
    }

    if (trimmed.startsWith('Chương ') || trimmed.startsWith('CHƯƠNG ')) {
        // Also ensure normal chapters don't mistakenly get picked up if they have page numbers (just in case)
        if (!trimmed.match(/\t\d+$/)) {
            currentSection = { type: 'chapter', title: trimmed, content: '' };
            sections.push(currentSection);
        } else {
            currentSection.content += line + '\n';
        }
    } else if (trimmed.startsWith('🚀 ')) {
        if (!trimmed.match(/\t\d+$/) && !trimmed.match(/\s+\d+$/)) {
            // Remove page numbers at the end if there's any stray
            const cleanTitle = trimmed.replace(/\s+\d+$/, '');
            currentSection = { type: 'technique', title: cleanTitle, content: '' };
            sections.push(currentSection);
        } else {
             // In case it's in TOC but we still parse it, though inTOC should handle it
             currentSection.content += line + '\n';
        }
    } else {
        currentSection.content += line + '\n';
    }
}

let sidebarHtml = '';
let mainHtml = '';

sections.forEach((sec, idx) => {
    const secId = `section-${idx}`;
    const title = sec.title.trim();
    
    if (sec.type === 'chapter') {
        sidebarHtml += `<div class="mt-8 mb-2 text-sm font-bold text-orange-500 uppercase tracking-wider px-4">${title}</div>\n`;
        mainHtml += `<section id="${secId}" class="content-section mb-12 scroll-mt-6"><h1 class="text-3xl font-bold text-orange-500 mb-6 border-b border-gray-700 pb-2">${title}</h1>\n`;
    } else if (sec.type === 'technique') {
        sidebarHtml += `<a href="#${secId}" id="nav-${secId}" class="nav-link block py-2 px-4 hover:bg-gray-800 hover:text-orange-400 rounded transition-colors text-sm text-gray-300 truncate border-l-4 border-transparent" title="${title}">${title}</a>\n`;
        mainHtml += `<section id="${secId}" class="content-section mb-16 relative scroll-mt-6">
                     <h2 class="text-2xl font-semibold text-gray-100 mb-6 flex items-center gap-2 sticky top-0 bg-[#0f1115]/95 backdrop-blur-sm z-30 py-4 border-b border-gray-800/80 shadow-sm transition-all">${title}</h2>\n`;
    } else {
        sidebarHtml += `<a href="#${secId}" id="nav-${secId}" class="nav-link block py-2 px-4 hover:bg-gray-800 hover:text-orange-400 rounded transition-colors text-sm font-semibold text-white border-l-4 border-transparent">${title}</a>\n`;
        if (title === "Giới thiệu") {
            sec.content = ""; // Clear the raw boring text
            mainHtml += `
            <section id="\${secId}" class="content-section mb-16 scroll-mt-6 relative rounded-3xl border border-gray-800/60 shadow-2xl">
                <!-- Background decorations -->
                <div class="absolute inset-0 bg-gradient-to-br from-gray-900 via-[#0f1115] to-gray-900 z-0"></div>
                <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-30 z-0"></div>
                <div class="absolute -top-32 -left-32 w-64 h-64 rounded-full bg-red-600/10 blur-3xl z-0 pointer-events-none"></div>
                <div class="absolute top-1/2 -right-32 w-80 h-80 rounded-full bg-orange-600/10 blur-3xl z-0 pointer-events-none"></div>

                <div class="relative z-10 p-10 lg:p-16 flex flex-col items-center text-center">
                    <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold mb-8 uppercase tracking-widest shadow-[0_0_10px_rgba(249,115,22,0.2)]">
                        <span class="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                        Khởi Tạo AI Agent Xuất Sắc
                    </div>
                    
                    <h1 class="text-5xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 mb-6 tracking-tight leading-tight pt-3 pb-4">
                        CẨM NANG 50+<br/>SYSTEM PROMPTS
                    </h1>
                    
                    <p class="text-lg lg:text-xl text-gray-300 leading-relaxed mb-10 max-w-2xl font-light">
                        Không dừng lại ở những câu lệnh đơn giản, đây là kho tàng các <strong class="text-orange-400 font-semibold">Khung Nhận Thức (Cognitive Frameworks)</strong> và quy tắc thiết lập nhân cách chuyên gia để "khai mở" sức mạnh thực sự của Mô hình Ngôn ngữ Lớn (LLM).
                    </p>
                    
                    <!-- Stats / Pillars -->
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mb-12">
                        <div class="bg-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-5 flex flex-col items-center justify-center transition-all hover:-translate-y-1 hover:border-orange-500/50 hover:bg-gray-800/60 hover:shadow-[0_4px_20px_rgba(249,115,22,0.15)] group cursor-default">
                            <div class="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">🧠</div>
                            <div class="text-[13px] font-bold text-gray-200 uppercase tracking-wide text-center">Khung Nhận Thức</div>
                        </div>
                        <div class="bg-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-5 flex flex-col items-center justify-center transition-all hover:-translate-y-1 hover:border-orange-500/50 hover:bg-gray-800/60 hover:shadow-[0_4px_20px_rgba(249,115,22,0.15)] group cursor-default">
                            <div class="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">🎭</div>
                            <div class="text-[13px] font-bold text-gray-200 uppercase tracking-wide text-center">Nhân Cách<br/>Chuyên Gia</div>
                        </div>
                        <div class="bg-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-5 flex flex-col items-center justify-center transition-all hover:-translate-y-1 hover:border-orange-500/50 hover:bg-gray-800/60 hover:shadow-[0_4px_20px_rgba(249,115,22,0.15)] group cursor-default">
                            <div class="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">💻</div>
                            <div class="text-[13px] font-bold text-gray-200 uppercase tracking-wide text-center">Tối Ưu<br/>Lập Trình</div>
                        </div>
                        <div class="bg-gray-800/40 backdrop-blur-sm border border-gray-700/50 rounded-xl p-5 flex flex-col items-center justify-center transition-all hover:-translate-y-1 hover:border-orange-500/50 hover:bg-gray-800/60 hover:shadow-[0_4px_20px_rgba(249,115,22,0.15)] group cursor-default">
                            <div class="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">⚙️</div>
                            <div class="text-[13px] font-bold text-gray-200 uppercase tracking-wide text-center">Quản Trị<br/>Đa Tác Tử</div>
                        </div>
                    </div>

                    <a href="#section-1" class="inline-flex items-center gap-3 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold py-3.5 px-8 rounded-full shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.6)] hover:scale-105 transition-all text-lg group">
                        Bắt đầu Khám phá
                        <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </a>
                </div>
            </section>\n`;
        } else {
             mainHtml += `<section id="\${secId}" class="content-section mb-12 scroll-mt-6">`;
        }
    }

    let subIdx = 0;
    let contentText = sec.content;
    
    // Escape HTML tags to prevent browser rendering breakages (e.g. <script> inside text)
    contentText = contentText.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    
    // Bold
    contentText = contentText.replace(/\*\*(.*?)\*\*/g, '<span class="font-bold text-white">$1</span>');
    
    // Extract Prompts to placeholders to avoid splitting them
    const prompts = [];
    const promptRegex = /Mẫu Prompt(?: \(Template\))?:\s*\*?"?([\s\S]*?)"?\*?(?=\n.*?(?:Ví dụ đối chiếu|Lưu ý triển khai)|$)/g;
    contentText = contentText.replace(promptRegex, (match, promptText) => {
        promptText = promptText.replace(/^[\*\"\'\s]+|[\*\"\'\s]+$/g, '');
        const id = `___PROMPT_BLOCK_${prompts.length}___`;
        prompts.push(`
        <div class="my-6 bg-gray-950 rounded-lg border border-gray-700 overflow-hidden shadow-lg relative group">
            <div class="bg-gray-800 px-4 py-2 flex justify-between items-center border-b border-gray-700">
                <span class="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                    <svg class="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    Mẫu Prompt
                </span>
                <button onclick="copyToClipboard(this)" class="text-xs bg-gray-700 hover:bg-orange-600 focus:outline-none text-white px-3 py-1 rounded transition-colors flex items-center gap-1 relative z-10 cursor-pointer">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                    <span>Copy</span>
                </button>
            </div>
            <div class="p-4 overflow-x-auto">
                <pre class="text-gray-300 text-sm whitespace-pre-wrap font-mono prompt-content leading-relaxed">${promptText}</pre>
            </div>
        </div>
        `);
        return id;
    });
    
    // Paragraphs and lists
    const blocks = contentText.split('\n');
    let inList = false;
    let comparisonState = 0; // 0=none, 2=leftcol, 3=rightcol
    let inTable = false;
    let tableRow = 0;

    for (let b of blocks) {
        b = b.trim();
        if (!b) continue;
        
        if (b === '[TABLE]') {
            inTable = true;
            tableRow = 0;
            mainHtml += `<div class="overflow-x-auto mb-8"><table class="w-full text-sm text-left text-gray-300 shadow-xl rounded-lg overflow-hidden border border-gray-800">\n`;
            continue;
        }
        if (b === '[/TABLE]') {
            inTable = false;
            mainHtml += `</tbody></table></div>\n`;
            continue;
        }
        if (inTable) {
            const cells = b.split('\t');
            if (tableRow === 0) {
                mainHtml += `<thead class="text-xs text-orange-400 bg-gray-800/80"><tr>`;
                cells.forEach(c => mainHtml += `<th class="px-6 py-4 border-b border-gray-700 tracking-wider font-bold">${c}</th>`);
                mainHtml += `</tr></thead><tbody class="divide-y divide-gray-800/50">\n`;
            } else {
                mainHtml += `<tr class="bg-gray-900/40 hover:bg-gray-800/60 transition-colors">`;
                cells.forEach((c, idx) => {
                    if (idx === 0) {
                        mainHtml += `<td class="px-6 py-4 font-semibold text-orange-200 border-b border-gray-800/50 align-top">${c}</td>`;
                    } else {
                        mainHtml += `<td class="px-6 py-4 border-b border-gray-800/50 leading-relaxed align-top">${c}</td>`;
                    }
                });
                mainHtml += `</tr>\n`;
            }
            tableRow++;
            continue;
        }

        if (b.startsWith('___PROMPT_BLOCK_')) {
            if (comparisonState === 3) { mainHtml += `</ul></div></div></div>\n`; comparisonState = 0; }
            if (comparisonState === 2) { mainHtml += `</div>\n`; comparisonState = 0; }
            if (inList) { mainHtml += '</ul>\n'; inList = false; }
            mainHtml += b + '\n';
        } else if (b.match(/^(?:[\●\-\○\■]\s*)/)) {
            let itemText = b.replace(/^(?:[\●\-\○\■]\s*)/, '');
            let keyMatch = itemText.match(/^([^:]+):/);
            let boldKey = keyMatch ? keyMatch[1] : '';

            // Detect 'Lưu ý triển khai' even when prefixed with a bullet — always exit comparison
            if (/lưu ý triển khai/i.test(boldKey)) {
                if (comparisonState === 3) { mainHtml += `</ul></div></div></div>\n`; comparisonState = 0; }
                if (comparisonState === 2) { mainHtml += `</div>\n`; comparisonState = 0; }
                if (inList) { mainHtml += '</ul>\n'; inList = false; }
                mainHtml += `<div class="bg-gray-800/40 border-l-4 border-orange-500 rounded-r-lg p-4 mb-5 shadow-sm">
                                <h3 class="text-orange-500 font-bold mb-1 uppercase tracking-wider text-sm">${boldKey}</h3>
                                <p class="text-gray-300 leading-relaxed mt-2">${itemText.replace(/^[^:]+:\s*/, '')}</p>
                             </div>\n`;
            } else if (boldKey.toLowerCase().includes('không có prompt')) {
                if (comparisonState === 3) { mainHtml += `</ul></div></div></div>\n`; comparisonState = 0; }
                if (comparisonState === 2) { mainHtml += `</div>\n`; comparisonState = 0; }
                if (inList) { mainHtml += '</ul>\n'; inList = false; }
                
                mainHtml += `<div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">`;
                mainHtml += `<div class="bg-red-950/20 border border-red-900/50 rounded-xl p-5 shadow-inner">
                                <h4 class="text-red-400 font-bold mb-3 flex items-center gap-2">
                                    <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                                    ${boldKey}
                                </h4>
                                <div class="text-gray-300 leading-relaxed text-sm">${itemText.replace(/^[^:]+:\s*/, '')}</div>
                             </div>`;
                comparisonState = 2;
            } else if (boldKey.toLowerCase().includes('có prompt') && comparisonState === 2) {
                mainHtml += `<div class="bg-green-950/20 border border-green-900/50 rounded-xl p-5 shadow-inner">
                                <h4 class="text-green-400 font-bold mb-3 flex items-center gap-2">
                                    <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    ${boldKey}
                                </h4>
                                <div class="text-gray-300 leading-relaxed text-sm">
                                    <p>${itemText.replace(/^[^:]+:\s*/, '')}</p>
                                    <ul class="mt-4 space-y-3">`;
                comparisonState = 3;
            } else if (comparisonState === 3) {
                 // Sub-bullet inside the green column — render as green list item
                 mainHtml += `<li class="pl-4 border-l-2 border-green-700/50 text-gray-300 relative text-sm leading-relaxed">
                                <span class="absolute left-[-5px] top-[10px] w-2 h-2 rounded-full bg-green-600/50"></span>
                                ${itemText.replace(/^([^:]+):/, '<strong class="text-green-400">$1:</strong>')}
                              </li>\n`;
            } else {
                if (comparisonState === 2) { mainHtml += `</div>\n`; comparisonState = 0; }
                
                if (!inList) { mainHtml += '<ul class="list-none space-y-3 mb-6">\n'; inList = true; }
                itemText = itemText.replace(/^([^:]+):/, '<strong class="text-orange-400">$1:</strong>');
                mainHtml += `<li class="pl-4 border-l-2 border-gray-700 leading-relaxed text-gray-300 relative">
                                <span class="absolute left-[-5px] top-[10px] w-2 h-2 rounded-full bg-gray-600"></span>
                                ${itemText}
                             </li>\n`;
            }
        } else {
            // Check for section headings first — these always break out of comparison state
            let titleMatch = b.match(/^(Khái niệm|Bản chất hoạt động(?: \([^()]+\))?|Sơ đồ luồng(?: \([^()]+\))?|Ví dụ đối chiếu(?: \([^()]+\))?|Lưu ý triển khai(?: \& Biến thể)?)(:\s*|$)(.*)/i);
            if (!titleMatch) titleMatch = b.match(/^(.*?Khái niệm)(:\s*)(.*)/i);

            if (titleMatch) {
                // Section headings close any active comparison state
                if (comparisonState === 3) { mainHtml += `</ul></div></div></div>\n`; comparisonState = 0; }
                if (comparisonState === 2) { mainHtml += `</div>\n`; comparisonState = 0; }
                if (inList) { mainHtml += '</ul>\n'; inList = false; }
                mainHtml += `<div class="bg-gray-800/40 border-l-4 border-orange-500 rounded-r-lg p-4 mb-5 shadow-sm">
                                <h3 class="text-orange-500 font-bold mb-1 uppercase tracking-wider text-sm">${titleMatch[1]}</h3>
                                <p class="text-gray-300 leading-relaxed mt-2">${titleMatch[3]}</p>
                             </div>\n`;
            } else if (comparisonState === 3) {
                // Any other content inside green column stays there
                mainHtml += `<li class="pl-4 border-l-2 border-green-700/50 text-gray-300 relative text-sm leading-relaxed">
                                <span class="absolute left-[-5px] top-[10px] w-2 h-2 rounded-full bg-green-600/50"></span>
                                ${b.replace(/^([^:]+):/, '<strong class="text-green-400">$1:</strong>')}
                              </li>\n`;
                continue;
            } else {
                if (comparisonState === 2) { mainHtml += `</div>\n`; comparisonState = 0; }
                if (inList) { mainHtml += '</ul>\n'; inList = false; }

                if (b.match(/^[IVX]+\.\s*(.*)/)) {
                    subIdx++;
                    const subId = `${secId}-sub-${subIdx}`;
                    sidebarHtml += `<a href="#${subId}" id="nav-${subId}" class="nav-link block py-1.5 px-8 hover:text-orange-400 transition-colors text-xs text-gray-400 font-medium tracking-wide truncate border-l-4 border-transparent" title="${b}">${b}</a>\n`;
                    mainHtml += `<h3 id="${subId}" class="content-section text-xl font-bold text-orange-400 mt-10 mb-4 border-l-4 border-orange-500 pl-4 py-1 bg-gray-800/30 w-fit pr-8 rounded-r-lg scroll-mt-20">${b}</h3>\n`;
                } else if (b.match(/^\d+\.\s*(.*)/) && b.length < 100) {
                    mainHtml += `<h4 class="text-lg font-semibold text-orange-300 mt-8 mb-3 flex items-center gap-2"><span class="w-2 h-2 rounded-full bg-orange-500 block relative top-[1px]"></span>${b}</h4>\n`;
                } else {
                    mainHtml += `<p class="mb-5 text-gray-300 leading-relaxed">${b}</p>\n`;
                }
            }
        }
    }
    if (comparisonState === 3) { mainHtml += `</ul></div></div></div>\n`; }
    else if (comparisonState === 2) { mainHtml += `</div>\n`; }
    if (inList) { mainHtml += '</ul>\n'; }
    
    // Restore prompts
    prompts.forEach((p_html, i) => {
        mainHtml = mainHtml.replace(`___PROMPT_BLOCK_${i}___`, p_html);
    });
    
    mainHtml += `</section>\n`;
});

const htmlTemplate = `<!DOCTYPE html>
<html lang="vi" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cẩm Nang 50+ System Prompts</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
        }
        ::-webkit-scrollbar-track {
            background: #1f2937;
        }
        ::-webkit-scrollbar-thumb {
            background: #4b5563;
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #f97316;
        }
    </style>
</head>
<body class="bg-gray-900 text-gray-200 h-screen overflow-hidden flex font-sans antialiased">
    <!-- Sidebar -->
    <aside class="w-80 bg-gray-900 border-r border-gray-800 flex flex-col h-full shrink-0 shadow-xl relative z-10">
        <div class="p-6 border-b border-gray-800 bg-gray-900/95 sticky top-0 backdrop-blur z-20">
            <h2 class="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500 tracking-tight">
                PROMPT LIBRARY
            </h2>
            <p class="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold text-orange-400">50+ Kỹ thuật Tối ưu AI</p>
        </div>
        <div class="flex-1 overflow-y-auto p-4 space-y-1 pb-20">
            ${sidebarHtml}
        </div>
    </aside>

    <!-- Main Content -->
    <main id="main-content" class="flex-1 h-full overflow-y-auto relative scroll-smooth bg-[#0f1115]">
        <div class="max-w-4xl mx-auto p-8 lg:p-12 pb-32">
            ${mainHtml}
        </div>
        
        <button id="back-to-top" onclick="document.getElementById('main-content').scrollTo({top:0,behavior:'smooth'})" class="fixed bottom-8 right-8 bg-gray-800 text-orange-500 p-3 rounded-full shadow-lg border border-gray-700 hover:bg-orange-500 hover:text-white transition-all opacity-50 hover:opacity-100 focus:outline-none">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
        </button>
    </main>

    <!-- Toast -->
    <div id="toast" class="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-2xl transition-all duration-300 opacity-0 pointer-events-none z-50 flex items-center gap-3 font-semibold translate-y-4">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
        <span>Đã copy prompt thành công!</span>
    </div>

    <script>
        function copyToClipboard(button) {
            const box = button.closest('.group');
            const content = box.querySelector('.prompt-content').innerText;
            
            navigator.clipboard.writeText(content).then(() => {
                const toast = document.getElementById('toast');
                toast.classList.remove('opacity-0', 'translate-y-4');
                toast.classList.add('opacity-100', 'translate-y-0');
                
                const originalContent = button.innerHTML;
                button.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg><span>Đã Copy</span>';
                button.classList.replace('bg-gray-700', 'bg-green-600');
                button.classList.replace('hover:bg-orange-600', 'hover:bg-green-500');
                
                setTimeout(() => {
                    toast.classList.remove('opacity-100', 'translate-y-0');
                    toast.classList.add('opacity-0', 'translate-y-4');
                    button.innerHTML = originalContent;
                    button.classList.replace('bg-green-600', 'bg-gray-700');
                    button.classList.replace('hover:bg-green-500', 'hover:bg-orange-600');
                }, 2000);
            }).catch(console.error);
        }

        // --- ScrollSpy Sidebar Feature ---
        document.addEventListener('DOMContentLoaded', () => {
            const sections = Array.from(document.querySelectorAll('section.content-section'));
            const mainEl = document.querySelector('main');
            
            function updateSpy() {
                let currentActId = null;
                for (let i = sections.length - 1; i >= 0; i--) {
                    const rect = sections[i].getBoundingClientRect();
                    // Check if the section's top is near the sticky header or above it
                    if (rect.top <= 120) {
                        currentActId = sections[i].id;
                        break;
                    }
                }
                if (!currentActId && sections.length > 0) {
                    currentActId = sections[0].id;
                }
                
                if (currentActId) {
                    document.querySelectorAll('.nav-link').forEach(a => {
                        a.classList.remove('bg-gray-800', 'text-orange-400', 'border-orange-500');
                        a.classList.add('border-transparent');
                        if (!a.classList.contains('text-white')) {
                            if (a.classList.contains('text-xs')) {
                                a.classList.add('text-gray-400');
                            } else {
                                a.classList.add('text-gray-300');
                            }
                        }
                    });
                    const activeLink = document.getElementById('nav-' + currentActId);
                    if (activeLink) {
                        activeLink.classList.remove('text-gray-300', 'text-gray-400', 'border-transparent');
                        activeLink.classList.add('bg-gray-800', 'text-orange-400', 'border-orange-500');
                    }
                }
            }

            mainEl.addEventListener('scroll', () => {
                updateSpy();
            });
            updateSpy(); // Initial call
        });
    </script>
</body>
</html>`;

fs.writeFileSync(outputFile, htmlTemplate);
console.log('Website generated in index.html');
