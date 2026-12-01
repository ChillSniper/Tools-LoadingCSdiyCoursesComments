// ==UserScript==
// @name         CS 自学指南历史评论
// @namespace    https://csdiy.wiki/
// @version      1.0.0
// @description  自动加载课程的历史评论，同页有多个讨论时可以切换。
// @match        https://csdiy.wiki/*
// @run-at       document-start
// @noframes
// @grant        none
// ==/UserScript==

(() => {
  'use strict';

  if (location.origin !== 'https://csdiy.wiki' || window !== window.top) return;

  // 课程路径与讨论编号来自 Ruiland 整理的公开索引。
  // https://gist.github.com/Ruiland/3a348b8c5a97c833752e97711d4afb4a
  const discussionNumbersByPath = {
    '/': [74, 941],
    '/必学工具/翻墙/': [303, 956, 946, 890, 926],
    '/必学工具/信息检索/': [370],
    '/必学工具/CMake/': [101],
    '/必学工具/Docker/': [103, 931],
    '/必学工具/Emacs/': [438],
    '/必学工具/Git/': [88, 897],
    '/必学工具/GitHub/': [77],
    '/必学工具/GNU_Make/': [146],
    '/必学工具/LaTeX/': [102],
    '/必学工具/Scoop/': [327],
    '/必学工具/thesis/': [184],
    '/必学工具/tools/': [104],
    '/必学工具/Vim/': [99],
    '/必学工具/workflow/': [281, 898, 952, 892],
    '/编程入门/C/CS50/': [87, 932],
    '/编程入门/C/Duke-Coursera-Intro-C/': [145],
    '/编程入门/cpp/AUT1400/': [311],
    '/编程入门/cpp/CS106B_CS106X/': [250, 927],
    '/编程入门/cpp/CS106L/': [285, 95, 885, 964],
    '/编程入门/DeCal/': [488, 886],
    '/编程入门/Functional/CS3110/': [491],
    '/编程入门/Functional/Haskell-MOOC/': [383],
    '/编程入门/Java/MIT 6.092/': [613, 930, 947],
    '/编程入门/MIT-Missing-Semester/': [76, 900, 925, 880, 943],
    '/编程入门/Python/CS50P/': [390],
    '/编程入门/Python/CS61A/': [271, 98],
    '/编程入门/Python/MIT6.100L/': [705, 929],
    '/编程入门/Rust/CS110L/': [91],
    '/编程入门/Rust/cs220/': [725],
    '/编程入门/Rust/cs431/': [515],
    '/编程语言设计与分析/CS242/': [494, 899],
    '/编程语言设计与分析/NJU-SoftwareAnalysis/': [497],
    '/编程语言设计与分析/PKU-SoftwareAnalysis/': [868],
    '/编译原理/CS143/': [134],
    '/编译原理/CS420/': [643],
    '/编译原理/NJU-Compilers/': [583],
    '/编译原理/PKU-Compilers/': [609],
    '/编译原理/SJTU-Compilers/': [754],
    '/编译原理/USTC-Compilers/': [672],
    '/并行与分布式系统/CS149/': [138],
    '/并行与分布式系统/MIT6.824/': [109, 915, 876],
    '/操作系统/CS162/': [430, 81, 842, 922],
    '/操作系统/HITOS/': [470],
    '/操作系统/MIT6.S081/': [106],
    '/操作系统/NJUOS/': [175],
    '/电子基础/EE16/': [160],
    '/电子基础/signal/': [166],
    '/电子基础/Signals_and_Systems_AVO/': [151],
    '/好书推荐/': [297, 118],
    '/后记/': [85, 895, 871, 923, 962],
    '/机器学习/CS189/': [185],
    '/机器学习/CS229/': [172, 879],
    '/机器学习/ML/': [154, 155],
    '/机器学习进阶/CMU10-708/': [640],
    '/机器学习进阶/CS229M/': [489],
    '/机器学习进阶/roadmap/': [169, 934],
    '/机器学习进阶/STA4273/': [507],
    '/机器学习进阶/STAT8201/': [518],
    '/机器学习系统/AICS/': [203],
    '/机器学习系统/CMU10-414/': [232],
    '/机器学习系统/CMU15-442/': [889, 972],
    '/机器学习系统/CSE234/': [860],
    '/机器学习系统/EML/': [696, 870],
    '/机器学习系统/MLC/': [209],
    '/计算机图形学/15462/': [360],
    '/计算机图形学/CS148/': [198],
    '/计算机图形学/GAMES101/': [126],
    '/计算机图形学/GAMES103/': [125],
    '/计算机图形学/GAMES202/': [181],
    '/计算机图形学/USTC ComputerGraphics/': [734],
    '/计算机网络/CS144/': [105],
    '/计算机网络/CS168/': [749, 894, 954, 951],
    '/计算机网络/topdown_ustc/': [223, 965],
    '/计算机网络/topdown/': [112],
    '/计算机系统基础/CS110/': [598],
    '/计算机系统基础/CSAPP/': [78, 79, 874],
    '/人工智能/CS188/': [132],
    '/人工智能/CS50/': [312],
    '/人工智能/Neural Networks：Zero to Hero/': [827, 939],
    '/软件工程/17803/': [616],
    '/软件工程/6031/': [133, 963],
    '/软件工程/CS169/': [107],
    '/深度生成模型/大语言模型/CMU11-667/': [763],
    '/深度生成模型/大语言模型/CMU11-711/': [757, 935],
    '/深度生成模型/大语言模型/CMU11-868/': [753],
    '/深度生成模型/大语言模型/CMU15-779/': [850],
    '/深度生成模型/MIT6.S184/': [785, 968],
    '/深度生成模型/roadmap/': [745, 884, 953],
    '/深度学习/CMU11-785/': [859, 942],
    '/深度学习/CS224n/': [141],
    '/深度学习/CS224w/': [174],
    '/深度学习/CS230/': [115],
    '/深度学习/CS231/': [173, 957],
    '/深度学习/CS285/': [122, 936],
    '/深度学习/EECS498-007/': [477, 961],
    '/深度学习/LHY/': [152, 153],
    '/深度学习/MIT6-7960/': [854],
    '/使用指南/': [293, 887, 924],
    '/数据结构与算法/6.006/': [395, 881],
    '/数据结构与算法/6.046/': [534],
    '/数据结构与算法/Algo/': [90, 875],
    '/数据结构与算法/CS170/': [116],
    '/数据结构与算法/CS61B/': [89, 781, 883, 959],
    '/数据科学/Data100/': [148],
    '/数据库系统/15445/': [92, 893, 958],
    '/数据库系统/15799/': [427],
    '/数据库系统/CS122/': [200],
    '/数据库系统/CS186/': [131, 877],
    '/数据库系统/CS346/': [336],
    '/数学基础/information/': [149, 933],
    '/数学基础/MITLA/': [284, 73, 949],
    '/数学基础/MITmaths/': [124, 969],
    '/数学进阶/6.042J/': [136],
    '/数学进阶/convex/': [330],
    '/数学进阶/CS126/': [130],
    '/数学进阶/CS70/': [82, 967, 928, 945],
    '/数学进阶/numerical/': [171],
    '/数学进阶/The_Information_Theory_Pattern_Recognition_and_Neural_Networks/': [439, 339],
    '/体系结构/CS61C/': [80, 955],
    '/体系结构/DDCA/': [479, 167],
    '/体系结构/N2T/': [161, 971],
    '/系统安全/CS161/': [159],
    '/系统安全/CSE365/': [405],
    '/系统安全/CSE466/': [409],
    '/系统安全/MIT6.1600/': [752, 970],
    '/系统安全/MIT6.858/': [135],
    '/系统安全/SEEDLabs/': [512],
    '/CS学习规划/': [83, 84, 896, 888, 938, 960],
    '/en/': [253, 940],
    '/en/必学工具/翻墙/': [848],
    '/en/必学工具/Git/': [581],
    '/en/必学工具/GitHub/': [582],
    '/en/必学工具/thesis/': [416],
    '/en/编程入门/MIT-Missing-Semester/': [805],
    '/en/编程入门/Python/CS61A/': [498],
    '/en/编程入门/Python/MIT6.100L/': [779],
    '/en/编程语言设计与分析/NJU-SoftwareAnalysis/': [778],
    '/en/编译原理/CS143/': [743],
    '/en/电子基础/signal/': [557],
    '/en/好书推荐/': [526],
    '/en/后记/': [338, 966],
    '/en/机器学习/CS229/': [761, 853],
    '/en/机器学习进阶/CS229M/': [517],
    '/en/机器学习系统/CMU10-414/': [599],
    '/en/计算机图形学/GAMES202/': [608],
    '/en/计算机系统基础/CSAPP/': [537],
    '/en/人工智能/CS188/': [555],
    '/en/软件工程/CS169/': [619],
    '/en/深度生成模型/大语言模型/CMU11-711/': [773],
    '/en/深度生成模型/MIT6.S184/': [822],
    '/en/深度生成模型/roadmap/': [797],
    '/en/深度学习/CS224n/': [856],
    '/en/深度学习/CS231/': [666],
    '/en/使用指南/': [529],
    '/en/数据结构与算法/CS61B/': [325],
    '/en/数据科学/Data100/': [559],
    '/en/数学基础/MITmaths/': [633],
    '/en/数学进阶/convex/': [768],
    '/en/数学进阶/CS70/': [379],
    '/en/数学进阶/The_Information_Theory_Pattern_Recognition_and_Neural_Networks/': [821],
    '/en/体系结构/CS61C/': [656],
    '/en/CS学习规划/': [548],
    '/en/Web开发/CS142/': [628],
    '/Web开发/CS142/': [280, 96],
    '/Web开发/CS571/': [467, 891],
    '/Web开发/fullstackopen/': [221],
    '/Web开发/mitweb/': [94, 878],
  };

  const decodedPath = decodeURI(location.pathname).replace(/\/index\.html$/, '/');
  const pagePath = decodedPath.endsWith('/') ? decodedPath : `${decodedPath}/`;
  const numbers = discussionNumbersByPath[pagePath];
  if (!numbers) return;

  const giscusOrigin = 'https://giscus.app';
  const repository = 'PKUFlyingPig/cs-self-learning';
  const discussionBase = `https://github.com/${repository}/discussions/`;
  let selectedNumber = String(numbers[0]);
  let clientScript;
  let commentFrame;

  function applyDiscussion() {
    clientScript.dataset.mapping = 'number';
    clientScript.dataset.term = selectedNumber;
    if (!commentFrame) return;

    const widgetUrl = new URL(commentFrame.src);
    if (widgetUrl.origin !== giscusOrigin || widgetUrl.searchParams.get('repo') !== repository) return;
    if (widgetUrl.searchParams.get('number') === selectedNumber && !widgetUrl.searchParams.has('term')) return;

    widgetUrl.searchParams.delete('term');
    widgetUrl.searchParams.set('number', selectedNumber);
    commentFrame.src = widgetUrl.href;
  }

  function addDiscussionControls() {
    const english = document.documentElement.lang.startsWith('en');
    const controls = document.createElement('p');
    controls.id = 'csdiy-history-comments';
    const githubLink = document.createElement('a');
    githubLink.textContent = english ? 'Read comments on GitHub' : '在 GitHub 查看评论';
    githubLink.href = `${discussionBase}${selectedNumber}`;
    githubLink.target = '_blank';
    githubLink.rel = 'noopener noreferrer';

    if (numbers.length > 1) {
      const label = document.createElement('label');
      label.textContent = english ? 'Historical discussion ' : '历史讨论 ';
      const picker = document.createElement('select');
      for (const number of numbers) {
        picker.add(new Option(`#${number}`, String(number)));
      }
      picker.addEventListener('change', () => {
        selectedNumber = picker.value;
        githubLink.href = `${discussionBase}${selectedNumber}`;
        applyDiscussion();
      });
      label.append(picker);
      controls.append(label, ' · ');
    }

    controls.append(githubLink);
    clientScript.before(controls);
  }

  function connectGiscus() {
    if (!clientScript) {
      clientScript = document.querySelector(`script[src="${giscusOrigin}/client.js"][data-repo="${repository}"]`);
      if (!clientScript) return;
      applyDiscussion();
      addDiscussionControls();
    }

    commentFrame = clientScript.parentElement.querySelector('iframe.giscus-frame[src]');
    if (!commentFrame) return;
    pageObserver.disconnect();
    applyDiscussion();

    // Giscus 退出登录时会重新设置 iframe 的地址，需要保留选中的讨论。
    new MutationObserver(applyDiscussion).observe(commentFrame, { attributeFilter: ['src'] });
  }

  const pageObserver = new MutationObserver(connectGiscus);
  pageObserver.observe(document, { childList: true, subtree: true });
  connectGiscus();
})();
