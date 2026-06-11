import {MODULE_ID} from "../main.js";

const SHOWN_KEY = "chat-welcome-message-shown";

export function showWelcome() {
    if (!game.user.isGM) return;
    const module = game.modules.get(MODULE_ID);
    const VIDEO_ID = "2Iq_so_GsLA";
    const EMBEDDED_VIDEO = `<iframe width="100%" height="auto" src="https://www.youtube.com/embed/${VIDEO_ID}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
    const WIKI_URL = module.protected ? `https://wiki.theripper93.com/premium/${MODULE_ID}` : `https://wiki.theripper93.com/free/${MODULE_ID}`;
    const MESSAGE = `<h1>${module.title}</h1>
    <p>원작자: <a href="https://theripper93.com">theripper93</a> / 한국어 번역: <a href="https://github.com/sepi-toolbox">sepi-toolbox</a></p>
    <p><strong>${module.title} 사용이 처음이신가요? <a href="${WIKI_URL}">위키</a>에서 빠른 시작 안내와 자료를 확인할 수 있습니다.</strong></p>
    ${VIDEO_ID ? EMBEDDED_VIDEO : ""}
    <p>지속적인 업데이트와 개발을 후원해 주시는 모든 <a href="https://www.patreon.com/theripper93">패트론</a>께 깊이 감사드립니다. 후원하시면 <strong>30개 이상의 유료 모듈</strong> 사용 권한과 <strong>우선 지원</strong>을 받으실 수 있습니다.</p>
    <p><strong>모든 자료와 모듈 둘러보기:</strong></p> <ul>
    <li><a href="https://theripper93.com/">theripper93의 모든 무료/유료 모듈 보기</a></li>
    <li><a href="${WIKI_URL}">${module.title} 위키</a></li>
    <li><a href="https://www.patreon.com/theripper93">패트론 후원하기</a></li>
    <li><a href="https://discord.theripper93.com/">디스코드 채널 참여하기</a></li>
    </ul>`;


    game.settings.register(MODULE_ID, SHOWN_KEY, {
        default: false,
        type: Boolean,
        scope: "world",
        config: false,
    });

    if (!game.settings.get(MODULE_ID, SHOWN_KEY)) {

        ChatMessage.create({
            user: game.user.id,
            whisper: game.users.filter(u => u.isGM).map(u => u.id),
            blind: true,
            content: MESSAGE,
        });

        game.settings.set(MODULE_ID, SHOWN_KEY, true);
    }
}