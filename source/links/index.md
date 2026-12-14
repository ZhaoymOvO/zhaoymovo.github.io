---
title: Links
date: 1970-01-01 00:00:00
---

<style>
    .Valhalla {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 8px;
    }

    .Valhalla a {
        display: block;
    }

    .card {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        column-gap: 16px;
        border-radius: 24px;
        /* box-shadow: 0 0 4px #6cf9; */
        /* height: 100%; */
        padding: 20px 24px;
    }

    .card .avatar {
        width: 96px;
        height: 96px;
        border-radius: 50%;
        object-fit: cover;
    }

    .card .text {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
    }

    .card .name {
        font-size: x-large;
        line-height: 1.2;
        overflow-wrap: anywhere;
    }

    div.demo {
        width: 360px;
        margin: 0 auto;
    }

    .Valhalla a:hover,
    a.demo:hover {
        background-color: #0000;
    }

    .Valhalla a:hover div.card,
    a.demo:hover div.card {
        box-shadow: 0 0 12px oklch(0.7 0.14 var(--primary-hue) / .5);
    }

    summary {
        color: var(--btn-content-hover);
        cursor: pointer;
    }

    @media screen and (max-width: 768px) {
        .Valhalla {
            grid-template-columns: minmax(0, 1fr);
        }

        .card {
            column-gap: 12px;
            padding: 16px 18px;
        }

        .card .avatar {
            width: 72px;
            height: 72px;
        }

        .card .name {
            font-size: large;
        }

        div.demo {
            width: 100%;
        }
    }
</style>
<p>
    若要添加友鏈，請 <a href="mailto:zhaoym233@hotmail.com">傳 E-Mail</a>；字段請展開下方 <code>&lt;summary&gt;</code> tag查看
<details>
    <summary>LINKEXCG.DOC</summary>
    <pre>name:      ZhaoymOvO
signature: 愛、そして自由
linktitle: ZhaoymOvO's Blog
avatar:    https://avatars.githubusercontent.com/u/109097598
link2site: https://zhaoymovo.github.io/</pre>
    <details>
        <summary>EXAMPLE.HTM</summary>
        <div class="demo">
            <a href="https://zhaoymovo.github.io/" class="demo" title="ZhaoymOvO's Blog">
                <div class="card">
                    <img src="https://avatars.githubusercontent.com/u/109097598" alt="GitHub" class="avatar">
                    <div class="text">
                        <div class="name">ZhaoymOvO</div>
                        <div class="signature">愛、そして自由</div>
                    </div>
                </div>
            </a>
        </div>
    </details>
</details>
</p>
<hr>
<div class="Valhalla">
    <a href="https://carolyn.sh" title="Carolyn's Place">
        <!-- QQ 1704104673 from Re:AnyHub by Huichen -->
        <div class="card">
            <img src="https://carolyn.sh/img/avatar.png" alt="Carolyn's Place" class="avatar">
            <div class="text">
                <div class="name">Carolyn Sun</div>
                <div class="signature">Where Carolyn Lives</div>
            </div>
        </div>
    </a>
    <a href="https://seia.site/" title="茶话会の后花园">
        <!-- QQ 1019116346 from TouhouMix 水³ & also in AnyHub -->
        <div class="card">
            <img src="https://seia.site/uploads/1791864760782-9d5fdf9ced73.jpg" alt="茶话会の后花园" class="avatar">
            <div class="text">
                <div class="name">百合園彌香</div>
                <div class="signature">茶话会里竟然有两个笨蛋，<br>我看这崔尼蒂也算是完了呀。</div>
            </div>
        </div>
    </a>
    <a href="https://groundrled.rth1.xyz/index.html" title="GroundRLed Personal Archive">
        <!-- QQ 2623516352 from Re:AnyHub by Huichen -->
        <div class="card">
            <img src="https://q1.qlogo.cn/g?b=qq&nk=2623516352&s=640" alt="GroundRLed Personal Archive" class="avatar">
            <div class="text">
                <div class="name">GroundRLed</div>
                <div class="signature">陌生人你来时带着信物，<br>原来也和我一样是身如焰。</div>
            </div>
        </div>
    </a>
    <a href="https://blog.neolnax.top/" title="NeolnaX's Blog">
        <!-- QQ 1982498619 from Re:AnyHub by Huichen -->
        <div class="card">
            <img src="https://blog.neolnax.top/cdn/uploads/1796157991365-dz32uxtf7m.png" alt="NeolnaX's Blog" class="avatar"
                style="object-fit: cover; object-position: top;">
            <div class="text">
                <div class="name">NeolnaX</div>
                <div class="signature">一个普通人的日常分享博客</div>
            </div>
        </div>
    </a>
    <!--  -->
    <!-- <div class="card" id="mailset">
    <div class="name">mail_set</div>
    <div class="signature">A student who is very lazy</div>
    <a href="https://www.mailset.top/"><img src="https://www.mailset.top/img/favicon.png" alt="Mailset" class="avatar"></a>
</div> -->
</div>
