import { tick as totp_tick, TOTP_code } from "./totp.js";
import { tick as timer_tick } from "./timer.js";

totp_tick();
timer_tick();

document.getElementById("copy").addEventListener("click", async function () {
    await navigator.clipboard.writeText(TOTP_code.textContent);
    const copy_icon = document.getElementById("copy_icon");

    copy_icon.setAttribute("src", "./assets/check_mark.svg");
    setTimeout(() => {
        copy_icon.setAttribute("src", "./assets/copy.svg");
    }, 400);
});
