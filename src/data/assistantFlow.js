const powerUrl = 'https://nds.taipower.com.tw/ndsWeb/ndft112.aspx';
const lineUrl = 'https://lin.ee/pdUoyF2';

export const assistantFlow = {
  start: {
    icon: 'bx-message-dots',
    title: '您遇到什麼問題呢',
    lead: '選擇最接近您目前狀況的選項，我會一步一步帶你排查。',
    trail: '選擇問題',
    note: {
      text: '若您已了解步驟可更快速除錯',
      links: [{ label: '官方技術支援網站', href: './index.html', newTab: false }],
    },
    options: [
      {
        next: 'checkPowerStatus',
        icon: 'bxs-traffic-barrier',
        label: '停電相關問題',
        hint: '停電前關機、供電異常',
      },
      {
        next: 'handleSoftwareLoginFailure',
        icon: 'bx-log-in',
        label: '學習王無法使用',
        hint: '無法登入萬試通',
      },
    ],
  },

  checkPowerStatus: {
    icon: 'bxs-traffic-barrier',
    title: '您當前的電力狀態',
    trail: '電力狀態',
    note: {
      text: '您當前的電力狀態',
      links: [{ label: '台電停電查詢系統', href: powerUrl }],
    },
    options: [
      {
        next: 'disableDocker',
        icon: 'bx-shield-quarter',
        label: '將要停電',
        hint: '先關閉容器再關閉 NAS',
      },
      {
        next: 'fixLoginErrorOnAllComputers',
        icon: 'bx-reset',
        label: '供電正常',
        hint: '電力正常，但無法登入',
      },
    ],
  },

  enableNasDocker: {
    icon: 'bxl-docker',
    title: '請開啟容器',
    trail: '開啟容器',
    note: {
      text: '技術支援網站指引',
      links: [
        { label: '怎麼開啟容器', href: './category_Study123.html#step3', newTab: false },
      ],
    },
    options: [
      { next: 'solved', icon: 'bx-like', label: '已可登入' },
      {
        next: 'unsolved',
        icon: 'bx-toggle-left',
        label: '無法開啟',
        hint: '容器開關無法操作',
      },
      {
        next: 'fixLoginErrorOnSingleComputer',
        icon: 'bx-error',
        label: '開啟了',
        hint: '仍無法登入',
      },
    ],
  },

  disableDocker: {
    icon: 'bxl-docker',
    title: '請將容器關閉',
    trail: '關閉容器',
    note: {
      text: '技術支援網站指引',
      links: [
        { label: 'NAS容器如何關閉', href: './category_Study123.html#overlist01', newTab: false },
      ],
    },
    options: [
      {
        next: 'unsolved',
        icon: 'bx-toggle-right',
        label: '無法關閉',
        hint: '容器開關無法操作',
      },
      {
        next: 'powerOffNAS',
        icon: 'bx-check',
        label: '已關閉',
        hint: '接著關閉 NAS 主機',
      },
    ],
  },

  fixNasBootError: {
    icon: 'bxs-plug',
    title: '確認NAS電源已插妥及地區供電',
    trail: '開機錯誤',
    note: {
      text: '技術支援網站指引',
      links: [
        { label: 'NAS主機怎麼開機', href: './category_Study123.html#step2', newTab: false },
        { label: '台電停電查詢系統', href: powerUrl },
      ],
    },
    options: [
      {
        next: 'enableNasDocker',
        icon: 'bx-like',
        label: '已正常開機',
        hint: 'NAS 燈號已正常',
      },
      {
        next: 'unsolved',
        icon: 'bx-error',
        label: '供電正常',
        hint: '無法開機',
      },
    ],
  },

  powerOffNAS: {
    icon: 'bx-power-off',
    title: '請長按NAS主機電源鍵進行關機',
    trail: 'NAS 關機',
    note: {
      text: '技術支援網站指引',
      links: [{ label: '如何關機', href: './category_Study123.html#overlist01', newTab: false }],
    },
    options: [
      {
        next: 'unsolved',
        icon: 'bxs-error-circle',
        label: '無法關機',
        hint: '長按電源鍵仍無反應',
      },
      {
        next: 'solved',
        icon: 'bx-check',
        label: '已關機',
        hint: '燈號已熄滅',
      },
    ],
  },

  handleSoftwareLoginFailure: {
    icon: 'bx-log-in',
    title: '無法登入萬試通',
    trail: '無法登入',
    note: { text: '請告訴我您無法登入的程度', links: [] },
    options: [
      {
        next: 'fixLoginErrorOnAllComputers',
        icon: 'bx-group',
        label: '全館電腦',
        hint: '館內多台電腦都無法登入',
      },
      {
        next: 'fixLoginErrorOnSingleComputer',
        icon: 'bx-user',
        label: '少數幾台電腦',
        hint: '只有部分電腦無法登入',
      },
    ],
  },

  fixLoginErrorOnSingleComputer: {
    icon: 'bx-user-circle',
    title: '萬試通登入帳密是否輸入正確',
    trail: '單台電腦',
    note: {
      text: '技術支援網站指引',
      links: [
        { label: '如何確認學生的帳號密碼?', href: './category_Study123.html#step5', newTab: false },
      ],
    },
    options: [
      {
        next: 'solved',
        icon: 'bx-like',
        label: '已正常登入',
        hint: '問題已解決',
      },
      {
        next: 'replaceStudy123Software',
        icon: 'bx-error',
        label: '正確',
        hint: '仍無法登入',
      },
    ],
  },

  fixLoginErrorOnAllComputers: {
    icon: 'bx-hdd',
    title: 'NAS主機是否已開機',
    trail: '全館電腦',
    note: {
      text: '技術支援網站指引',
      links: [
        { label: 'NAS主機怎麼開機', href: './category_Study123.html#step2', newTab: false },
      ],
    },
    options: [
      {
        next: 'solved',
        icon: 'bx-like',
        label: '已可登入',
        hint: '問題已解決',
      },
      {
        next: 'fixNasBootError',
        icon: 'bx-power-off',
        label: '無法開機',
        hint: 'NAS 沒有反應',
      },
      {
        next: 'enableNasDocker',
        icon: 'bx-error',
        label: '已開機',
        hint: '仍無法登入',
      },
    ],
  },

  replaceStudy123Software: {
    icon: 'bx-download',
    title: '重新安裝Study123檔案',
    trail: '重裝軟體',
    note: {
      text: '技術支援網站指引',
      links: [
        { label: '如何重新安裝Study123', href: './category_Study123.html#step4', newTab: false },
      ],
    },
    options: [
      {
        next: 'solved',
        icon: 'bx-like',
        label: '已正常登入',
        hint: '問題已解決',
      },
      {
        next: 'editConfigIP',
        icon: 'bx-error',
        label: '重裝過',
        hint: '仍無法登入',
      },
    ],
  },

  editConfigIP: {
    icon: 'bx-planet',
    title: '修改config.txt為館內IP',
    trail: '修改 IP',
    note: {
      text: '技術支援網站指引',
      links: [
        { label: '如何修改config.txt IP', href: './category_Study123.html#step4', newTab: false },
      ],
    },
    options: [
      {
        next: 'solved',
        icon: 'bx-like',
        label: '已正常登入',
        hint: '問題已解決',
      },
      {
        next: 'unsolved',
        icon: 'bx-error',
        label: '修改過',
        hint: '仍無法登入',
      },
    ],
  },

  solved: {
    terminal: 'solved',
    icon: 'bx-like',
    title: '您已完成基本操作',
    trail: '已完成',
    message: '恭喜您',
    note: {
      text: '如有其他疑問請點選',
      links: [{ label: '返回助手', href: './assistant.html', newTab: false }],
    },
  },

  unsolved: {
    terminal: 'unsolved',
    icon: 'bxs-no-entry',
    title: '非常抱歉',
    trail: '需工程師協助',
    message: '問題已涉及專業領域須由工程師處理',
    highlight: '請務必於LINE@再次告知我們您無法解決 並靜待資訊部回覆',
    lineUrl,
    note: {
      text: '於工作日9:30至21:00間回覆您',
      links: [],
    },
  },
};
