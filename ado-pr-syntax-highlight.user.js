// ==UserScript==
// @name         Azure DevOps – PR diff syntax highlighting
// @namespace    https://github.com/ywolff/azure-devops-userscripts
// @version      1.1
// @description  Syntax highlighting in the “All Changes” view of Azure DevOps pull requests. A userscript port of the “Syntax Highlighter for Azure DevOps” extension (ckob/ado-syntax-highlighter), with Prism pinned and verified by SHA-256.
// @author       ywolff
// @license      MIT
// @homepageURL  https://github.com/ywolff/azure-devops-userscripts
// @supportURL   https://github.com/ywolff/azure-devops-userscripts/issues
// @updateURL    https://raw.githubusercontent.com/ywolff/azure-devops-userscripts/main/ado-pr-syntax-highlight.user.js
// @downloadURL  https://raw.githubusercontent.com/ywolff/azure-devops-userscripts/main/ado-pr-syntax-highlight.user.js
// @match        https://dev.azure.com/*
// @match        https://*.visualstudio.com/*
// @run-at       document-idle
// @grant        none
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-core.min.js#sha256=6caad316dd991f24f8004e0b9c19c055cb5829ff65e973fbee406f96d81b8e7e
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-markup.min.js#sha256=879fc9d256c352d980e053857fa707330853b8bfb67ce284ea661a24dec5756e
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-css.min.js#sha256=8c9760dba7f26ea842016919544dd9b73a78a36d5b07a1e9842c333ed18ab6ae
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-clike.min.js#sha256=c76ba4e240932bdc75546be30e550f5ba5e13815ff71511c76e9e27ac3072444
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-regex.min.js#sha256=d28d252129d89f6b976358a67627450bd7ab15964137c4fac316f060a3ad859f
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-javascript.min.js#sha256=0345ea83e12b7b974e953c79a64dea35a40308309449db70b82020fb688ac321
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-markup-templating.min.js#sha256=f30f032fbe9ae45fcc0fe93e7e930906ee70c3eebeb7e35a5e96ed09caf1b730
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-c.min.js#sha256=9e05cf21207bff46afbf80cb8f43bb58bc4a4a87b68f28bc0470342f69345209
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-cpp.min.js#sha256=12077d9ea67882c149066e94843a6ede9036994b3724bfc45b31d97619328e14
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-csharp.min.js#sha256=f4eca14394e584a4a3a747fe6dc0a93ddbc657880f7dbac3f8d119ccb206107e
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-aspnet.min.js#sha256=da03b82f2d0812f71a54a2affbbac7f2a9e9e18002ad0f2c1b0d1a68250f69a2
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-cshtml.min.js#sha256=5a13f556353d76fd4c09b71721851cdd22f6fab24dca1e1f5e4d4de0f23549c9
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-fsharp.min.js#sha256=e641623295f0926aa8a47840f5dedbb5cdbd8f92b1ebf8e2ed27e340023543a8
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-basic.min.js#sha256=a89e8136769148ad394702c20c6dae422a3307a88f3472deef7a22283d4b350d
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-vbnet.min.js#sha256=0136c5639d3690c98c6394398fa5ab71288d06724af704c4a6fc8d9ac98bdfbc
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-objectivec.min.js#sha256=00d57da20333ec54a14c57651b6b8b18dd0f33036e11f59a6307c278170755b7
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-java.min.js#sha256=4c2dc81dfc9efa51e38a7573938065288c63c64850f01a32f8a7b20a3e24c5a7
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-kotlin.min.js#sha256=68c1ddff0d10147c006688289c310ccbfb5283c8687b4bcb9bf7bc9bbdf9f41c
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-scala.min.js#sha256=2b73d569dc4cd469bce912291cd285819e8798f20c7ca56b16b40e6ffc737a24
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-groovy.min.js#sha256=23797a1e79b83c0216c7ca025671b1d8575305b13ce22b64aa3d2a96b4a3b5ef
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-go.min.js#sha256=1225b4afb593126d4082da5fd2b131aede39831c2b2a62d6b07ea025acd2bf3f
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-rust.min.js#sha256=8ca261bb964333c717703059de8ff81e80a75d52c637913ef6f982da1ee82acb
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-swift.min.js#sha256=69c8a062618949fbc7b69989ab7fb2b7bc111b28ea329e53713c7a2885614b20
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-dart.min.js#sha256=906161333796982dcfee193b58d1cc7e1bf953c158bb25cfd07bf37c85df5e11
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-python.min.js#sha256=ed4385685bcf2d4935c8dbbab4bde16603da1329e092d2bf36c3dadd67e9a85c
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-ruby.min.js#sha256=2511dcef4c4c79f8be63fcdcd56af9be91406a5ed192065da3713ab45bdb97b2
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-php.min.js#sha256=9ec5c5a78996db36f16d000b81e3f1cd27ac4edb3e1fc0ff6fe5aba9f9c7b377
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-perl.min.js#sha256=2bad12c8983d7a09a6c8640d22b6ba89eb7e78cc76ae8076ba002e727769cae8
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-lua.min.js#sha256=f6ca280a77564667cc1006e59e31e338b01eee0ef840ae02a9bd5a0fc5ea4553
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-r.min.js#sha256=4befa5be96b6404c53ebc7c00e66df4a823169ab67f196ce2455451072fd1328
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-julia.min.js#sha256=43f0d8ef17b029c337905e6f87a78220ed560644c3e12ebd5f4d56bbef684956
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-haskell.min.js#sha256=fdbddfef1dd984f9855f993408d54cd499f6591fa00aa2088674d30148bb4d68
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-elixir.min.js#sha256=e1f6357ad3271d25ad5a2af8d34d93882cec605e98ec719499ee9ebec44ef4ce
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-erlang.min.js#sha256=7612f02966570909503ca4692e355c90efc9e5ac054331a4d8b9457f97fca512
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-clojure.min.js#sha256=52067602944f8d1a416b3c1ff73b6d2b881230fd6af66ef3f385284ff6afe181
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-typescript.min.js#sha256=852f5513bb9ca9db247f86ecfce74acc91c541749d34929157240518fef8152a
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-jsx.min.js#sha256=0c8b80e4d98f6813ef95fd0e7ae2862cc0804ec305e0ad1f99c0a4bb7c28f865
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-tsx.min.js#sha256=752c15ed4ff1d03e042b407b332892e1097d5f5e348861e2e26db20d71b349bf
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-json.min.js#sha256=956d86baa5ae7ec4106758f354ac2d140bdcd7fc103dece02f73ed12b8d663e4
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-yaml.min.js#sha256=719c8e8b8c344dc9de510c729f65ba840b1502a0a8e7e25e2ad19ee715f65c02
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-toml.min.js#sha256=bc71428fec2670d59cda5ad3359615c91892f914f526cf6bfe316fc2ad55aff2
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-ini.min.js#sha256=cf1b61f4a67f0101005c5133e22113e2f3a74f1c7917034e084df688f1735381
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-properties.min.js#sha256=3272abb494806e743c8be4ee9220362c9c06a7282320198ca0bbd365cd8be147
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-editorconfig.min.js#sha256=fd76620e055869132a2d56f16c4e5cec62a67bd38de725a2b5dcb7e036a982bc
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-ignore.min.js#sha256=f0dd38346afb937de8ff3a41b1c572f89e709bd00b0bff82aa3d801b513ab034
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-csv.min.js#sha256=16b46a25df5ae882bb853b31aaa5245b8eaa354a605a7a40877add9e92487946
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-bash.min.js#sha256=6260814110e5182f2956e3bd257429548d9dbf2a9b66a63719b26cf9fac966a7
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-powershell.min.js#sha256=1ed401e08fc42847849774f9c9e171545ead0e0495958ea050aa9188db6c9849
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-batch.min.js#sha256=485dccf09a6a69c4fbe32b1f1424cc812086623bc2bff91c9971c5831f482c6c
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-sql.min.js#sha256=3fc5f8ce69950ec73adc972f061df42aaea78faa4864709134ea2adc083f3a33
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-markdown.min.js#sha256=9f1166a087d9a9ffb3a833f2bccbe00920b55b41ade02a0b3054b7ab5fbc70ea
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-docker.min.js#sha256=a6cc0faa5977a40652f62798a692a5ae171e0380480df3ed056e117597ec52dd
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-makefile.min.js#sha256=4c1c05235779d4bff287b9ffc71dfb7dc10157c1a89bc49e0de2adb59d3635ee
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-cmake.min.js#sha256=396b5dbd10b253da47571a76be989ee39aa4bfc41ecd2436ab08294d2205476d
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-diff.min.js#sha256=f16816fb2242a84c6ff6715a48c6d0a3e469e3250912cb9f1b755ca537d02f48
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-git.min.js#sha256=fbd283eeef140c3d12ab89bd02ebf3e3627ee02f68e2d8461d8e0de9f9aec12b
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-http.min.js#sha256=06bed64cc0fd93c445d4b91f9cf4e6abb29a5fbd6ea45578d657a5eebdc24621
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-scss.min.js#sha256=149a0fb3381c07a609cd671fd14958d1737c6ec1682deafd0b6d2018df9e5c91
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-less.min.js#sha256=25fdec342714b9e2fd9662daf66c1f1f17d96fb6d0ca80d4da30d99c05059ffb
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-graphql.min.js#sha256=04519bfa04631ce1f85533803a510d594763c2b9ab5c13d209cfeb3b300ef355
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-protobuf.min.js#sha256=7d1620ec30c379b432c631efa55acc14ddafda724aa4f19cb1993306ccd9b35f
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-hcl.min.js#sha256=6c8bc9ea13f7ad08648eb2ffdda99d5ed674844220b2b4757aeb19d06fc78b18
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-bicep.min.js#sha256=c3d410845f905fd43d8822938086f0e7bfa416888ced86599a05e6821a4d386c
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-kusto.min.js#sha256=72c0d75a13d29514efbc32f07731c7eb75d8f0074cd0812d19b19cc4cf6fb650
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-latex.min.js#sha256=6c3b3cc08aa80f0f5d0a1e02091e8c2b77d978f9b798fdfcf9e7013f02805b6a
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-mermaid.min.js#sha256=a3d80f874c42c276eaece44c945944a5b10a02e3f9617b67985a07deffc26119
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-plant-uml.min.js#sha256=fc71f654177cb1d98a8b7c9eaad249d19b2d1f04b33997bf1c9d22e1f62f610a
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-gherkin.min.js#sha256=3be0eccbdf71bd0ffc489099ff8aaf000d93ce7eb2c8a6d0909ce339bf37fa97
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-nginx.min.js#sha256=7cfd310f8cb3a53f2c4c71c371c0701a0b2d8aef82298d890d696448df5625ed
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-nix.min.js#sha256=e7a673205c6b8d0465da4733b807e174cb72f3a65a55b5d8ff4a9d6a8de008cb
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-verilog.min.js#sha256=514737f71168639d34c58f09f8df2f8c6a353721d3efb994d7d25b8fd28252d6
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-vhdl.min.js#sha256=ee5947f78e274be4fb424949e09f9d8f332d416185b623dacef1600c821df7e9
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-tcl.min.js#sha256=c4b3bc154e1770c24a83d834aee607db61480bb1d7f300013d35c127546a2424
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-matlab.min.js#sha256=baaef5df8387fb64b23c96d2fc9f5f2003581e2e8e5e4d3f016a11142273f9a7
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-armasm.min.js#sha256=ffd7f2520d9f85c09a37491f3223e0fecbe44b2f707c1c289098ea8c9e026bb8
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-nasm.min.js#sha256=cbac1813149748c6214c2190fdbfe5adfc5a8e9bc2722a19d669c30aeb55769d
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/components/prism-xml-doc.min.js#sha256=8e3ac013e11e0b1e07600772e458e47ae0a40b061b35c9958cb33e1dc4fd715d
// @require      https://cdn.jsdelivr.net/npm/prismjs@1.30.0/plugins/keep-markup/prism-keep-markup.min.js#sha256=5d01acaec2752a94119c27bf7572512f7e31d0403c03798fca648ce58e916b26
// ==/UserScript==

/*
 * Security: the Prism files above are downloaded ONCE by Tampermonkey (at install or
 * update) and checked against their SHA-256. If the CDN served different content,
 * Tampermonkey would refuse to run the script. The script itself makes no network
 * request, calls no API and sends nothing anywhere: it only recolors lines that are
 * already displayed.
 *
 * Highlighting logic adapted from ckob/ado-syntax-highlighter
 *   Copyright (c) 2025 https://github.com/ckob – MIT License
 * Prism.js 1.30.0 – MIT License – https://prismjs.com
 * Colors: “One Light” (prism-themes, MIT) and “Tomorrow Night” (Prism, MIT).
 *
 * Adding a language: see the README (“Adding a language”).
 */

(function () {
  'use strict';

  /* ===================== Settings ===================== */

  const CONFIG = {
    // 'auto' (follows the Azure DevOps theme), 'light' or 'dark'
    theme: 'auto',
    // Custom patterns, checked first: file name (case-insensitive, * = wildcard) -> Prism language
    customPatterns: {
      // '*.conf': 'ini',
    },
  };

  /* ==================================================== */

  if (typeof Prism === 'undefined') {
    console.warn('[ADO highlight] Prism is not loaded: check the @require lines.');
    return;
  }
  // Prevent Prism from automatically highlighting other elements of the page.
  Prism.manual = true;

  // Full file names
  const NAME_MAP = {
    'dockerfile': 'docker',
    'makefile': 'makefile',
    'gnumakefile': 'makefile',
    'cmakelists.txt': 'cmake',
    'directory.build.props': 'markup',
    'directory.build.targets': 'markup',
    'directory.packages.props': 'markup',
    'nuget.config': 'markup',
    '.editorconfig': 'editorconfig',
    '.gitignore': 'ignore',
    '.dockerignore': 'ignore',
    '.npmignore': 'ignore',
    '.gitattributes': 'ignore',
  };

  // Extension -> Prism language (anything not listed is tried as-is, e.g. "py", "rb")
  const EXT_MAP = {
    md: 'markdown', markdown: 'markdown',
    cs: 'csharp', csx: 'csharp', cshtml: 'cshtml', razor: 'cshtml',
    fs: 'fsharp', fsx: 'fsharp', fsi: 'fsharp', vb: 'vbnet',
    csproj: 'markup', vbproj: 'markup', fsproj: 'markup', props: 'markup', targets: 'markup',
    xml: 'markup', config: 'markup', resx: 'markup', xaml: 'markup', html: 'markup', htm: 'markup',
    svg: 'markup', xsd: 'markup', xslt: 'markup', nuspec: 'markup', manifest: 'markup',
    c: 'c', h: 'cpp', cpp: 'cpp', cc: 'cpp', cxx: 'cpp', hpp: 'cpp', hh: 'cpp', hxx: 'cpp', inl: 'cpp',
    mm: 'objectivec',
    java: 'java', kt: 'kotlin', kts: 'kotlin', scala: 'scala', sc: 'scala', groovy: 'groovy', gradle: 'groovy',
    go: 'go', rs: 'rust', swift: 'swift', dart: 'dart',
    py: 'python', pyi: 'python', rb: 'ruby', php: 'php', pl: 'perl', pm: 'perl', lua: 'lua',
    r: 'r', jl: 'julia', hs: 'haskell', ex: 'elixir', exs: 'elixir', erl: 'erlang', hrl: 'erlang',
    clj: 'clojure', cljs: 'clojure', cljc: 'clojure', edn: 'clojure',
    js: 'javascript', mjs: 'javascript', cjs: 'javascript', jsx: 'jsx',
    ts: 'typescript', mts: 'typescript', cts: 'typescript', tsx: 'tsx',
    json: 'json', jsonc: 'json', json5: 'json',
    yml: 'yaml', yaml: 'yaml', toml: 'toml', ini: 'ini', cfg: 'ini', properties: 'properties', csv: 'csv',
    sh: 'bash', bash: 'bash', zsh: 'bash',
    ps1: 'powershell', psm1: 'powershell', psd1: 'powershell',
    bat: 'batch', cmd: 'batch', sql: 'sql',
    mk: 'makefile', cmake: 'cmake', diff: 'diff', patch: 'diff', http: 'http',
    css: 'css', scss: 'scss', less: 'less', graphql: 'graphql', gql: 'graphql',
    proto: 'protobuf', tf: 'hcl', tfvars: 'hcl', hcl: 'hcl', bicep: 'bicep', kql: 'kusto', csl: 'kusto',
    tex: 'latex', mmd: 'mermaid', mermaid: 'mermaid', puml: 'plant-uml', plantuml: 'plant-uml',
    feature: 'gherkin', nix: 'nix',
    v: 'verilog', vh: 'verilog', sv: 'verilog', svh: 'verilog',
    vhd: 'vhdl', vhdl: 'vhdl',
    tcl: 'tcl', xdc: 'tcl', sdc: 'tcl',
    m: 'matlab', asm: 'nasm', s: 'armasm',
  };

  const globToRegex = (p) => new RegExp('^' + p.toLowerCase().replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$');

  function languageFor(fileName) {
    if (!fileName) return null;
    const name = fileName.toLowerCase();
    for (const [pattern, lang] of Object.entries(CONFIG.customPatterns)) {
      if (globToRegex(pattern).test(name)) return lang;
    }
    if (NAME_MAP[name]) return NAME_MAP[name];
    const dot = name.lastIndexOf('.');
    const ext = dot >= 0 ? name.slice(dot + 1) : '';
    const lang = EXT_MAP[ext] || ext;
    return Prism.languages[lang] ? lang : null;
  }

  /* ---------- Theme ---------- */

  const THEME_CSS = `
.adoh-light .token.comment, .adoh-light .token.prolog, .adoh-light .token.cdata { color: hsl(230, 4%, 64%); }
.adoh-light .token.doctype, .adoh-light .token.punctuation, .adoh-light .token.entity { color: hsl(230, 8%, 24%); }
.adoh-light .token.attr-name, .adoh-light .token.class-name, .adoh-light .token.boolean, .adoh-light .token.constant, .adoh-light .token.number, .adoh-light .token.atrule { color: hsl(35, 99%, 36%); }
.adoh-light .token.keyword { color: hsl(301, 63%, 40%); }
.adoh-light .token.property, .adoh-light .token.tag, .adoh-light .token.symbol, .adoh-light .token.deleted, .adoh-light .token.important { color: hsl(5, 74%, 59%); }
.adoh-light .token.selector, .adoh-light .token.string, .adoh-light .token.char, .adoh-light .token.builtin, .adoh-light .token.inserted, .adoh-light .token.regex, .adoh-light .token.attr-value, .adoh-light .token.attr-value > .token.punctuation { color: hsl(119, 34%, 47%); }
.adoh-light .token.variable, .adoh-light .token.operator, .adoh-light .token.function { color: hsl(221, 87%, 60%); }
.adoh-light .token.url { color: hsl(198, 99%, 37%); }
.adoh-light .token.attr-value > .token.punctuation.attr-equals, .adoh-light .token.special-attr > .token.attr-value > .token.value.css { color: hsl(230, 8%, 24%); }
.adoh-light.language-css .token.selector { color: hsl(5, 74%, 59%); }
.adoh-light.language-css .token.property { color: hsl(230, 8%, 24%); }
.adoh-light.language-css .token.function, .adoh-light.language-css .token.url > .token.function { color: hsl(198, 99%, 37%); }
.adoh-light.language-css .token.url > .token.string.url { color: hsl(119, 34%, 47%); }
.adoh-light.language-css .token.important, .adoh-light.language-css .token.atrule .token.rule { color: hsl(301, 63%, 40%); }
.adoh-light.language-javascript .token.operator { color: hsl(301, 63%, 40%); }
.adoh-light.language-javascript .token.template-string > .token.interpolation > .token.interpolation-punctuation.punctuation { color: hsl(344, 84%, 43%); }
.adoh-light.language-json .token.operator { color: hsl(230, 8%, 24%); }
.adoh-light.language-json .token.null.keyword { color: hsl(35, 99%, 36%); }
.adoh-light.language-markdown .token.url, .adoh-light.language-markdown .token.url > .token.operator, .adoh-light.language-markdown .token.url-reference.url > .token.string { color: hsl(230, 8%, 24%); }
.adoh-light.language-markdown .token.url > .token.content { color: hsl(221, 87%, 60%); }
.adoh-light.language-markdown .token.url > .token.url, .adoh-light.language-markdown .token.url-reference.url { color: hsl(198, 99%, 37%); }
.adoh-light.language-markdown .token.blockquote.punctuation, .adoh-light.language-markdown .token.hr.punctuation { color: hsl(230, 4%, 64%); font-style: italic; }
.adoh-light.language-markdown .token.code-snippet { color: hsl(119, 34%, 47%); }
.adoh-light.language-markdown .token.bold .token.content { color: hsl(35, 99%, 36%); }
.adoh-light.language-markdown .token.italic .token.content { color: hsl(301, 63%, 40%); }
.adoh-light.language-markdown .token.strike .token.content, .adoh-light.language-markdown .token.strike .token.punctuation, .adoh-light.language-markdown .token.list.punctuation, .adoh-light.language-markdown .token.title.important > .token.punctuation { color: hsl(5, 74%, 59%); }
.adoh-light .token.bold { font-weight: bold; }
.adoh-light .token.comment, .adoh-light .token.italic { font-style: italic; }
.adoh-light .token.entity { cursor: help; }
.adoh-light .token.namespace { opacity: 0.8; }
.adoh-light .token.token.tab:not(:empty):before, .adoh-light .token.token.cr:before, .adoh-light .token.token.lf:before, .adoh-light .token.token.space:before { color: hsla(230, 8%, 24%, 0.2); }
.adoh-dark .token.comment, .adoh-dark .token.block-comment, .adoh-dark .token.prolog, .adoh-dark .token.doctype, .adoh-dark .token.cdata { color: #999; }
.adoh-dark .token.punctuation { color: #ccc; }
.adoh-dark .token.tag, .adoh-dark .token.attr-name, .adoh-dark .token.namespace, .adoh-dark .token.deleted { color: #e2777a; }
.adoh-dark .token.function-name { color: #6196cc; }
.adoh-dark .token.boolean, .adoh-dark .token.number, .adoh-dark .token.function { color: #f08d49; }
.adoh-dark .token.property, .adoh-dark .token.class-name, .adoh-dark .token.constant, .adoh-dark .token.symbol { color: #f8c555; }
.adoh-dark .token.selector, .adoh-dark .token.important, .adoh-dark .token.atrule, .adoh-dark .token.keyword, .adoh-dark .token.builtin { color: #cc99cd; }
.adoh-dark .token.string, .adoh-dark .token.char, .adoh-dark .token.attr-value, .adoh-dark .token.regex, .adoh-dark .token.variable { color: #7ec699; }
.adoh-dark .token.operator, .adoh-dark .token.entity, .adoh-dark .token.url { color: #67cdcc; }
.adoh-dark .token.important, .adoh-dark .token.bold { font-weight: bold; }
.adoh-dark .token.italic { font-style: italic; }
.adoh-dark .token.entity { cursor: help; }
.adoh-dark .token.inserted { color: green; }
  `;
  const style = document.createElement('style');
  style.id = 'ado-highlight-style';
  style.textContent = THEME_CSS;
  document.head.appendChild(style);

  let detectedTheme = null;
  function themeFor(el) {
    if (CONFIG.theme === 'light') return 'adoh-light';
    if (CONFIG.theme === 'dark') return 'adoh-dark';
    if (detectedTheme) return detectedTheme;
    const rgb = (getComputedStyle(el).color.match(/\d+/g) || [0, 0, 0]).map(Number).slice(0, 3);
    const lin = rgb.map((c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
    const luminance = 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2];
    // Light text = Azure DevOps dark mode
    detectedTheme = luminance > 0.5 ? 'adoh-dark' : 'adoh-light';
    return detectedTheme;
  }

  /* ---------- Highlighting ---------- */

  const NON_CODE = '.screen-reader-only, span[aria-hidden="true"]';

  function highlightLine(line, lang) {
    line.dataset.adohDone = '1';

    // Accessibility elements, kept as they are
    const keep = [...line.querySelectorAll(NON_CODE)].map((el) => el.cloneNode(true));

    // Copy of the content without them; the keep-markup plugin preserves the
    // changed-word highlights that Azure DevOps already put in the line.
    const source = line.cloneNode(true);
    source.querySelectorAll(NON_CODE).forEach((el) => el.remove());

    const code = document.createElement('code');
    code.className = 'language-' + lang;
    while (source.firstChild) code.appendChild(source.firstChild);
    Prism.highlightElement(code, false);

    const content = document.createElement('div');
    content.className = themeFor(line) + ' language-' + lang;
    while (code.firstChild) content.appendChild(code.firstChild);

    const copy = line.cloneNode(false);
    copy.dataset.adohDone = '1';
    copy.classList.add('ado-highlighted');
    keep.forEach((el) => copy.appendChild(el));
    copy.appendChild(content);

    // Like the original extension: hide the original line instead of replacing it,
    // otherwise the "Add comment" button stops working.
    line.style.display = 'none';
    line.after(copy);
  }

  function processCard(card) {
    const nameEl = card.querySelector('.repos-change-summary-file-icon-container + .flex-column .text-ellipsis');
    const lang = languageFor(nameEl ? nameEl.textContent.trim() : null);
    if (!lang) return;
    card.querySelectorAll('.monospaced-text > .repos-line-content:not([data-adoh-done])').forEach((line) => {
      try { highlightLine(line, lang); } catch (e) { line.dataset.adohDone = '1'; }
    });
  }

  function run() {
    if (!location.href.includes('/_git/')) return;
    document.querySelectorAll('.repos-summary-header').forEach(processCard);
  }

  let pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => { pending = false; run(); });
  }

  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  window.addEventListener('popstate', schedule);
  run();
})();
