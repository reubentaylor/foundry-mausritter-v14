import {renderMausritterTemplate, DialogV1} from "../../compat.js";

export async function showAdditionalItemsInfoDialog(items) {
    const template = 'systems/mausritter/templates/dialogs/additional-item-info.html';
    const html = await renderMausritterTemplate(template, {items: items})
    const d = new DialogV1({
        title: "Additional starting items",
        content: html,
        buttons: {
            ok: {
                icon: '<i class="fas fa-check"></i>',
                label: 'ok',
                callback: (html) => {
                }
            },
        },
        default: "ok",
        close: () => {
        }
    });
    d.render(true);
}