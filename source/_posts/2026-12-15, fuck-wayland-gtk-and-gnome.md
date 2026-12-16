---
title: Fuck Wayland, GTK and GNOME
date: 2026-12-15 17:39:19
categories:
  - Computer 
tags:
  - Linux
  - GUI
  - Desktop
---

openSUSE Tumbleweed 更新 KDE Plasma 6.8 有感，以及去你媽的 Linux desktop

<!-- more -->

10 月中旬，我所用的主力 Linux desktop 系統 openSUSE Tumbleweed 推送了 Plasma 6.8  
在此之前 Plasma 多次講「啊我們要移除 X.Org」最後還是移除了個棍母，所以我有理由相信這次的更新也是常規變更  
事實證明我錯了，Plasma 真的決心給 Wayland 這坨驚天大糞帶到所有 Linux desktop 用戶面前

我之前的文章並不會大量的用粗口，畢竟有正事我們講正事  
但是 Wayland 這套驚天大糞給我的弱智使用體驗讓我徹底繃不住了  
我現在有千言萬語想罵  
當然，還要帶著和 Wayland 一起爛但還是給人當作寶貝的 GTK 和 GNOME 一起罵  
freedesktop.org 你別高興早了，哪天不高興了連著你一起罵

## 去你媽的 Wayland

### 相較於 X.Org，Wayland 是如何改善他媽的安全性問題的？

Wayland 講得很對，X.Org 是一個非常老非常過時的顯示協議  
XLFD？無人在意；Root Window？放在縮放率不同的顯示器上簡直是災難  
再加上軟體隨便能抓用戶輸入，隨便能偽造用戶輸入，隨便能抓用戶熒幕上畫了什麼，說 X.Org 又老又爛還一點都不安全大概是非常合理的

但是 Wayland 是怎麼做的？  
這傻逼幹的事情是一切看上去不好的就直接砍掉你知道嗎

抓用戶輸入，偽造用戶輸入，抓熒幕顯示內容是不是有安全問題？當然有  
但是你他媽直接砍掉還不給任何替代方案是什麼意思？  
GNOME, Plasma 自己做自己的 RDP 實作，wlroots 搞一坨 wayvnc，再加上 KRdp 用的編碼方式實際上 Windows mstsc.exe 是讀不了的，VNC 也是埋汰垃圾協議（雖然足夠精簡以至於放在無頭伺服器上挺好），導致整個 Wayland 生態裡唯一可用的遠端桌面解決方案是 GNOME 內建 RDP 實作？  
那萬一我沒有廣域網路位址呢？我他媽為了遠端桌面還要特意裝一個 Tailscale 嗎？我不想用 GNOME 怎麼辦？我用 Plasma 我還得專門給 Windows 上裝個傻逼 FreeRDP 然後手敲智障命令連接遠端主機？那我用其他桌面環境怎麼辦？我還得裝個 RealVNC？  
原本那些支援 Linux + X.Org 的遠端桌面解決方案呢？全都他媽的死掉  
好砍，就這樣砍，乾脆給你砍的冚家仆街  

砍掉抓熒幕顯示內容還有一個問題，你老的會議軟體熒幕錄影軟體全都死掉啦  
一開始傻逼 Wayland 根本不給你加，你用戶體驗關我開發者屌毛事情，我寫的開心就是好  
18 年的時候 GNOME 和 Plasma 率先給傻逼 Wayland 擦屁股，用 XDG Desktop Portal + PipeWire 來做到先頂著用  
20 年的時候喜歡用那幫子屁功能不支援的 WM 的人終於反應過來不對了，開始給 wlroots 打補丁，搞了個 wlr-screencopy-unstable-v1 接上 XDG 用  
至於我們的 Wayland 呢？這幫子智障在六年後才想起來軟體也是會要有抓熒幕內容的需求的，花了六年才給合併到 ext-image-copy-capture-v1 和 ext-image-capture-source-v1  
這幫子智障自己搞得好像根本不用電腦一樣，遠端桌面視頻會議是花了六年才想起來，和 GNOME 那幫子野狗講 no usecase 一副德行

Wayland 還砍掉了 SSD（預設強制伺服器端視窗裝飾，不是你的寶貝固態硬碟）  
不過說是砍掉，但也就 GNOME 這種野狗桌面環境會真的響應了  
KWin 啊 wlroots 這種腦子勉強還在的 WM 肯定是不答應啊，萬一一個軟體不定義視窗標題列和邊框那不直接死掉了  
正是因此，在傻逼 GNOME 上你開個 Kitty 終端機窗口標題列是一坨不知道什麼地方來的純色的沒有任何操作控件的屎  
你想關掉 Kitty 得用他媽鍵盤上的 Alt + F4  
真他媽砍的不知天地為何物了

### 相較於 X.Org，Wayland 加的新功能實作的怎樣？

那我們 Wayland 新加入的，又新又好的功能總該做的不錯了吧？  
好你媽個頭  
就如同我[之前](/2025/12/26/why-wayland-sucked/)講的一樣，desktop client os 面向的用戶群體根本不在意你媽逼的模塊化  
desktop 的 usecase 就是他媽高度複雜的，你越想所有的東西需要的人自己做，結果就越是在每個桌面環境都要適配一遍和操你媽的我不做了兩個答案之間選一個  
像 GNOME 這種傻逼就要開始鬧了，SSD 我們砍掉不支援，分數縮放我們按到實驗功能裡（順帶一提 GNOME 的分數縮放開啟難度和關掉「贊助 GNOME」提示的難度相當），Wayland Overlay 那更是 no usecase

接下來就是我們 Wayland 愛好者最喜歡吹的智障 HDR 了  
我真的不知道到底都是誰在喜歡 HDR 這種一看就知道是衝著你視力來的弱智東西，更別提現在最常見的 HDR 內容是他媽的 Facebook 上的冚家富貴 HDR 廣告  
就連內容創作者都認為 HDR 這種東西因為目標客戶的熒幕素質各不相同實際上不如 SDR 內容產出更可控，都不知道這群傻逼 Wayland 愛好者在吹什麼懶趴三小  
那麼這麼坨大糞的適配怎麼樣？  
答案是適配了個棍母  
color-management-v1 color-representation-v1 才剛進 Staging，各家之前一直用的讓 Wayland 愛好者誇誇的傻逼 HDR 實現一直是自己手搓的，HDR 映射和色彩準確度不如阿卡林和棍母更容易觀測到  
那，其他的和顯示器相關的東西呢？  
又是傻逼 GNOME 的愛好者的享福時刻了，你所熱愛的 GNOME 對 VRR 和 tearing-control-v1 的支援狀態如同棍母和阿卡林一般哈哈

#### 對於 CJK 區最重要的 IME

這一段我真得給個 H4 小標題了  
CJK 區強依賴的 IME 正是傻逼 Wayland 生態割裂體現的最淋漓盡致的地方  
text-input-v3 是 Wayland 的實現，input-methon-v2 是 wlroots 的實現  
想必在 Wayland 個桌面環境下對輸入法的支援一定很棒吧？  

哈哈，吃屎去吧  
GNOME 這個傻逼給 text-input-v3 綁死在這世界上最弱智的輸入法框架 iBus 上，一個在老一點電腦上候選詞欄能卡他媽的一秒才顯示出來的弱智輸入法框架，可用的輸入方案也一個個都是偽人，詞庫可用性甚至不如智障 Apple 的系統內嵌輸入法  
KWin 在輸入法實現上也是個傻逼，混用 input-method-v1 轉譯，你猜為什麼 Fcitx5 在 Plasma 下一直容易出現漏字的問題？就是因為這個傻逼 input-method-v1 是純粹的半成品  

那 wlroots-based WM 下的輸入法體驗總該正常了吧？哈哈，逗你玩的呢  
text-input-v3 和 input-method-v2 都用的雙緩衝狀態更新，每次狀態變更都要 commit 並核對 serial，合成器作為中間代理，必須不斷地把客戶端的狀態翻譯轉傳給 Fcitx5，再把 Fcitx5 的結果轉傳回去  
一旦你打字太快，或者打字的同時切換視窗什麼的，就可以開始享福了，serial 直接錯位，輕則吞字，中則出現刪不掉的幽靈預編輯文字，重則帶著整個 Fcitx5 自刎歸天  

單 input-method-v2 就正常了嗎？哈哈，做夢去吧  
input-method-v2 下 Fcitx5 用 zwp_input_method_keyboard_grab_v2 來抓鍵盤控制權，判斷哪些要丟給輸入法哪些丟回給軟體  
恭喜你，又發現了一個極度依賴精準時序的設計  
key_release 事件丟失，不是文字連打就是按什麼都變成快捷鍵，太享受了吧

至於候選詞欄，也有地雷埋著  
雖然上面沒講過，但是 Wayland 砍掉了 X.Org 原本支援的查詢熒幕座標功能，Fcitx5 只能把候選詞欄作為 input_popup_surface 回報給合成器，合成器依賴軟體主動上報的 set_cursor_rectangle 來定位候選詞欄的位置，你猜猜如果軟體不好好上報 set_cursor_rectangle，候選詞欄的位置會怎麼飛？

遇到 X11 舊時代軟體跑 XWayland 的時候就更享福了，喜歡單獨給 XWayland 軟體一個個設置 X/GTK/QtIM 模組嗎？好設愛設多設哈哈  
還有 Chromium / Electron 的爛賬，預設都是走的 X11，喜歡一個個加 --ozone-platform=wayland, --enable-wayland-ime 和 --wayland-text-input-version=3 嗎？好設愛設多設哈哈  
打遊戲的遇上 SDL / GLFW / Proton 那就更有意思了，要麼完全接不上輸入法，要麼就是學舊時代 Windows 遊戲一樣卡輸入法哈哈

順帶一提，Wayland 帶來的所有上述傻逼問題最後鍋都是 Fcitx5 背哦  
在 Wayland 下 Fcitx5 要給 KWin wlroots 和 GNOME 單獨定製代碼  
所有底層協議碎片化與合成器轉發競態的惡果，在體感上都會變成 Wayland 上的 Fcitx5 簡直是一坨屎哦

**CJK 區的 Wayland 愛好者們，你們是最他媽不該給 Wayland 辯護的**

### freedesktop.org 和合成器們給 Wayland 擦了多少回屁股？

我一直不贊成在寫文章的時候用一大堆 1. 2. 3. - - - 來突出重點，因為這樣寫出來的根本不配叫他媽的文章  
但是 freedesktop.org 和合成器們給 Wayland 擦屁股的地方太他媽多了，不列表我要寫他媽一輩子了  
我不想多說，直接開始列表

- xdg-desktop-portal<br>解決應用程式什麼系統資源都摸不到的問題
- ScreenCast & Screenshot<br>提供熒幕畫面捕捉
- GlobalShortcuts<br>填補 Wayland 砍掉全域按鍵攔截導致軟體自定義背景熱鍵失效的問題
- RemoteDesktop & InputCapture<br>填補 Wayland 禁止注入鍵鼠與偵測熒幕邊界導致遠端桌面與鍵鼠共享癱瘓的問題
- Clipboard<br>解決無焦點軟體無法讀寫剪貼簿的問題
- FileChooser & OpenURI & Secret & Background<br>解決沙盒與受限軟體檔案讀寫、喚起瀏覽器、存取密碼鑰匙圈與背景常駐需求

有了這些修補，軟體肯定在桌面環境之間暢通無阻了吧？  
哈哈，做夢呢  
單 xdg-desktop-portal 本身是空殼哦  
每個桌面環境的實現是不一樣的哦  
GNOME 有 xdg-desktop-portal-gnome & xdg-desktop-portal-gtk，KDE 有 xdg-desktop-portal-kde，當然還有 xdg-desktop-portal-wlr, -hyprland, -cosmic, -generic  
你猜猜他們之間有沒有差異呢？

### so, fuck Wayland

就如同我[之前](/2025/12/26/why-wayland-sucked/)講的一樣，desktop client os 面向的用戶群體根本不在意你媽逼的模塊化  
Wayland 喜歡讓軟體自己寫自己想要的功能最後的結果就是導致 Wayland 下桌面軟體的開發和普通用戶的使用體驗變成更大的一坨屎  
開發者他媽的為了在所有桌面環境下都能跑要給每一個桌面環境打弱智補丁  
打了也不見得每個桌面環境下用戶體驗就能統一，甚至部分功能在某些傻逼 GNOME 這種喜歡搞特殊的桌面上根本不可能跑起來  
最後的結果就是開發者不喜歡傻逼 Linux desktop，用戶也不喜歡傻逼 Linux desktop

## 去你媽的 GNOME 和 GTK

終於講完傻逼 Wayland 了  
雖然只有 Wayland 是實打實對我使用 Linux desktop 造成了毀滅性打擊的，但是我也不會因此放過 GNOME 和 GTK  
首先，Wayland 這坨屎就是這兩坨屎的母公司 RedHat 帶頭拉出來的  
其次，GNOME 和 GTK 的擁躉們在我面前拉的屎可太多了  
不過我對 GNOME 和 GTK 的怨氣並不算太大，大概後面兩段會文明一點

GNOME 的破事要從它的歷史開始講起，從開天闢地開始講起  
GNOME 項目最開始的目的就是對 Qt 逼宮，對著 KDE 一頓抄，防止 Trolltech 把 Qt 變成純粹商業產品  
客觀地講，GNOME 最初的使命非常的成功，KDE Free Qt Foundation 的成立就是最好的證明  
但之後呢？

GNOME 3 幹了一件和 Wayland 幹的非常像的事——大刀闊斧的砍，用戶用什麼我砍什麼  
GNOME 砍掉了面板砍掉了托盤砍掉了桌面圖標砍掉了幾乎一切  
你說，我要用怎麼辦呢？  
GNOME 只會給你兩個答案：插件，和 no usecase, closed, won't fix.  
是所有東西都能通過插件解決嗎？很顯然不是  
少掉的 overlay 不會因為一個插件就回來，不支援的 tearing-control 也不會因為加了插件就能用  
那插件能解決的東西呢？  
GNOME 隨便一個大版本更新，你的插件就全部不再可用  
每次 GNOME 更新，插件就都要重寫 Metadata，更何況 GNOME 和 GTK 的跨版本更新每次都是成噸的 breaking change，直接改 Metadata 繼續用的操作是個負責任的插件開發者都幹不出來  

不光是 GNOME 本身大刀闊斧的砍，GTK 也是大刀闊斧的砍  
上面就講過 GTK 跨版本更新一堆 breaking change，對於這點最具有說服力的是 LXDE 創始人的講座

<img src="/image/2026-12-15/lxde.bmp" style="max-height: 350px;">

之後的事情大家也知道，LXDE 遷移到了 Qt，選擇不陪 GTK 玩  
還有像 InkScape 這樣的為了 port 到 GTK 4 還要花錢請人專門來幹的項目

從某種意義上來說，從 RedHat 的視角來看，這一切都是為了給 RHEL 當有頭伺服器/工作站用的大客戶，砍掉這些大客戶不需要的功能也算是一種合情合理的降低成本的選擇  
但是 GNOME 也就罷了，Wayland 和 GTK 並不光是 RHEL 的大客戶在用的，依然有大量的社區項目使用著 Wayland 和 GTK  
RHEL 無疑是在用自己的大客戶的需求強姦整個 Linux 社區

<img src="/image/2026-12-15/gnome.png" style="max-height: 350px;">
<span style="text-align: center; font-size: smaller; display: block; color: gray;">みんなのための独立したコンピューティングプラットフォーム？RHELのためだけに作れたデスクトップ環境！</span>

<p></p>

<img src="/image/2026-12-15/stopthemingmy.app.png" style="max-height: 350px;">
<span style="text-align: center; font-size: smaller; display: block; color: gray;">
    給 GNOME 傳公開信乞求 GNOME 不要給用戶 theming my app 的權力<br>
    順帶一提這個 Stop Theming My App 的署名名單裡主要都是 GNOME 基金會參與者、GNOME 社區貢獻者呢<br>
    真是中立又客觀
</span>

就這樣還有人深愛著 GNOME 和 GTK，說 LibAdwaita 好看，說 GNOME 簡潔  
即使 LibAdwaita 自由度甚至不及 WinForms，即使 GTK API 變動頻繁更新如同重構般緊張刺激，即使 GNOME 本體近乎殘廢不裝插件沒有可用性

## 今年是 Linux 桌面元年嗎？

是啊，每年都能看到有人講「Linux 桌面元年來了」的  
真的來了嗎？  
有 Wayland 這樣傲慢的顯示協議，有 GNOME 這樣傲慢的桌面環境，有 GTK 這樣傲慢的開發框架  
我祝福 Linux 桌面環境的未來，但我選擇換回 Windows 做我的主力系統

RedHat 及其非企業客戶的擁躉，祝你冚家富貴
