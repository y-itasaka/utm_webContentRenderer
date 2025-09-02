import { LightningElement } from 'lwc';
import getHtmlContent from '@salesforce/apex/WebContentController.getHtmlContent';

export default class WebContentRenderer extends LightningElement {
    recordId;
    htmlContent;

    connectedCallback() {
        // ① クエリパラメータから recordId を取得（例: ?recordId=a2Hxxxxxxxx）
        const params = new URLSearchParams(window.location.search);
        this.recordId = params.get('recordId');

        // ② クエリになければ URL パスから recordId を抽出（末尾にIDがあるパターン）
        if (!this.recordId) {
            const pathSegments = window.location.pathname.split('/');
            for (let i = pathSegments.length - 1; i >= 0; i--) {
                const segment = pathSegments[i];
                if (/^[a-zA-Z0-9]{15,18}$/.test(segment)) {
                    this.recordId = segment;
                    break;
                }
            }
        }

        // ③ デバッグ出力（F12コンソールで確認用）
        console.log('取得したrecordId:', this.recordId);

        // ④ Apex呼び出し → innerHTMLとして描画
        if (this.recordId) {
            getHtmlContent({ recordId: this.recordId })
                .then((result) => {
                    console.log('HTML取得結果:', result);
                    this.htmlContent = result;
                    window.requestAnimationFrame(() => {
                        const container = this.template.querySelector('.html-container');
                        if (container && this.htmlContent) {
                            container.innerHTML = this.htmlContent;
                        }
                    });
                })
                .catch(error => {
                    console.error('Apex呼び出しエラー:', error);
                });
        } else {
            console.warn('recordIdが見つかりませんでした');
        }
    }
}
