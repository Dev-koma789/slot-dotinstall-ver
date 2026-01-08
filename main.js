"use strict"; // 厳格モード（ミスをエラーとして検出しやすくする）

{
  // スロットの「1列」を表すクラス
  class Panel {
    constructor() {
      // パネル全体の <section> を作成
      const section = document.createElement("section");
      section.classList.add("panel");

      // 表示用の画像要素を作成
      this.img = document.createElement("img");
      // 初期表示用にランダム画像を設定
      this.img.src = this.getRandomImage();

      // setTimeout のIDを保持するためのプロパティ
      // 今はまだタイマーがないので undefined
      this.timeoutId = undefined;

      // STOPボタンを作成
      this.stop = document.createElement("button");
      this.stop.textContent = "STOP";
      this.stop.classList.add("stop");

      // sectionの中に画像とSTOPボタンを入れる
      section.appendChild(this.img);
      section.appendChild(this.stop);

      // STOPボタンが押されたときの処理
      this.stop.addEventListener("click", () => {
        // 次に実行予定のタイマーを止める
        clearTimeout(this.timeoutId);
        // タイマーIDをリセット
        this.timeoutId = undefined;
        // 回転中フラグをOFFにする
        this.isSpinning = false;
      });

      // <main> にこのパネルを追加
      const main = document.querySelector("main");
      main.appendChild(section);
    }

    // ランダムな画像パスを1つ返す関数
    getRandomImage() {
      const images = ["img/seven.png", "img/bell.png", "img/cherry.png"];
      return images[Math.floor(Math.random() * images.length)];
    }

    // パネルを回転させる処理
    spin() {
      // すでに回転中なら、二重起動を防ぐため何もしない
      if (this.isSpinning) return;

      // 「今から回転する」という状態を記録
      this.isSpinning = true;

      // 画像をランダムに変更（1コマ分）
      this.img.src = this.getRandomImage();

      // 50ms後にもう一度 spin を呼ぶ（擬似ループ）
      this.timeoutId = setTimeout(() => {
        // 一旦フラグを戻してから
        this.isSpinning = false;
        // 次の回転を開始
        this.spin();
      }, 50);
    }
  }

  // パネルの数（設定値）
  const PANEL_COUNT = 3;

  // Panel インスタンスを3つ作成して配列に格納
  const panels = Array.from({ length: PANEL_COUNT }, () => new Panel());

  // SPINボタンを取得
  const spin = document.getElementById("spin");

  // SPINボタンが押されたときの処理
  spin.addEventListener("click", () => {
    // 全てのパネルに「回れ」という命令を出す
    panels.forEach((panel) => {
      panel.spin();
    });
  });
}
