const LIBRARIES = [
  {
    "name": "MediaPipe",
    "tagline": "カメラで手・顔・体のランドマークをリアルタイム認識",
    "languages": ["Python", "JavaScript"],
    "tags": ["Vision", "Camera", "AI", "Gesture"],
    "can_build": [
      "エアキャンバス（手で空中に絵を描く）",
      "ハンドジェスチャーでゲーム操作",
      "顔の向きで車を動かす",
      "体のポーズを使ったフィットネスアプリ"
    ],
    "link": "https://mediapipe.dev/"
  },
  {
    "name": "OpenCV.js",
    "tagline": "画像・動画の処理をブラウザ上で実行できる定番ライブラリ",
    "languages": ["JavaScript", "C++", "Python"],
    "tags": ["Vision", "Camera", "Image"],
    "can_build": [
      "リアルタイム顔検出",
      "色でオブジェクトを追跡",
      "QRコード・バーコードスキャナー",
      "背景除去ツール"
    ],
    "link": "https://docs.opencv.org/4.x/d5/d10/tutorial_js_root.html"
  },
  {
    "name": "face-api.js",
    "tagline": "ブラウザだけで顔検出・表情認識・年齢推定ができる",
    "languages": ["JavaScript"],
    "tags": ["Vision", "AI", "Face"],
    "can_build": [
      "笑顔で写真を自動撮影",
      "表情に応じてUIが変わるアプリ",
      "複数人の顔を区別する出欠システム",
      "ARフィルターの土台"
    ],
    "link": "https://github.com/justadudewhohacks/face-api.js"
  },
  {
    "name": "ml5.js",
    "tagline": "TensorFlowを初心者向けに包んだ、数行でMLができるライブラリ",
    "languages": ["JavaScript"],
    "tags": ["AI", "ML", "Camera"],
    "can_build": [
      "画像を撮ったら何の物体か判定",
      "独自ジェスチャーを学習させる",
      "テキスト感情分析",
      "手書き数字認識"
    ],
    "link": "https://ml5js.org/"
  },
  {
    "name": "TensorFlow.js",
    "tagline": "ブラウザ・Node.js上でニューラルネットワークを訓練・実行",
    "languages": ["JavaScript"],
    "tags": ["AI", "ML", "Deep Learning"],
    "can_build": [
      "リアルタイム物体検出",
      "自分のデータで独自AIを学習",
      "音声コマンド認識",
      "姿勢推定ゲーム"
    ],
    "link": "https://www.tensorflow.org/js"
  },
  {
    "name": "Tone.js",
    "tagline": "ブラウザで音楽・シンセサイザーをJavaScriptで作れる",
    "languages": ["JavaScript"],
    "tags": ["Audio", "Music"],
    "can_build": [
      "キーボードで弾けるシンセサイザー",
      "ルーパー（録音して繰り返す）",
      "ゲームBGMをプログラムで生成",
      "リズムマシン・ドラムシーケンサー"
    ],
    "link": "https://tonejs.github.io/"
  },
  {
    "name": "Phaser.js",
    "tagline": "ブラウザ向け2Dゲームエンジン、物理・アニメーション込み",
    "languages": ["JavaScript"],
    "tags": ["Game", "2D", "Physics"],
    "can_build": [
      "横スクロールアクションゲーム",
      "タワーディフェンス",
      "パズルゲーム",
      "マルチプレイヤーシューティング"
    ],
    "link": "https://phaser.io/"
  },
  {
    "name": "Three.js",
    "tagline": "ブラウザで3Dグラフィックスを扱えるWebGLラッパー",
    "languages": ["JavaScript"],
    "tags": ["3D", "Graphics", "WebGL"],
    "can_build": [
      "インタラクティブな3Dポートフォリオ",
      "3Dゲーム",
      "データの3D可視化",
      "VR/ARコンテンツ（WebXR連携）"
    ],
    "link": "https://threejs.org/"
  },
  {
    "name": "Matter.js",
    "tagline": "2D物理エンジン、重力・衝突・バネ・関節をシミュレート",
    "languages": ["JavaScript"],
    "tags": ["Physics", "Game", "2D"],
    "can_build": [
      "崩れる積み木シミュレーター",
      "ピンボールゲーム",
      "布や縄のシミュレーション",
      "物理パズルゲーム"
    ],
    "link": "https://brm.io/matter-js/"
  },
  {
    "name": "p5.js",
    "tagline": "Processing発祥のクリエイティブコーディングライブラリ",
    "languages": ["JavaScript"],
    "tags": ["Creative", "Drawing", "Animation"],
    "can_build": [
      "ジェネラティブアート（自動生成絵画）",
      "パーティクルエフェクト",
      "音楽に反応するビジュアライザー",
      "インタラクティブなアニメーション"
    ],
    "link": "https://p5js.org/"
  },
  {
    "name": "D3.js",
    "tagline": "データをSVGで動くグラフ・チャートに変換する最強ライブラリ",
    "languages": ["JavaScript"],
    "tags": ["Data", "Visualization", "Chart"],
    "can_build": [
      "アニメーション付き棒グラフ・折れ線グラフ",
      "インタラクティブな地図",
      "ネットワーク関係図",
      "リアルタイムで更新されるダッシュボード"
    ],
    "link": "https://d3js.org/"
  },
  {
    "name": "Socket.io",
    "tagline": "リアルタイム双方向通信を簡単に実装できるWebSocketライブラリ",
    "languages": ["JavaScript", "Node.js"],
    "tags": ["Realtime", "Multiplayer", "Network"],
    "can_build": [
      "オンラインマルチプレイヤーゲーム",
      "リアルタイムチャットアプリ",
      "複数人が同時編集できるホワイトボード",
      "ライブ投票・リアクションシステム"
    ],
    "link": "https://socket.io/"
  },
  {
    "name": "Electron",
    "tagline": "HTML/JS/CSSで作ったWebアプリをデスクトップアプリ化",
    "languages": ["JavaScript", "Node.js"],
    "tags": ["Desktop", "App", "Utility"],
    "can_build": [
      "自作テキストエディタ",
      "ポモドーロタイマー常駐アプリ",
      "ファイル整理ツール",
      "スクリーンレコーダー"
    ],
    "link": "https://www.electronjs.org/"
  },
  {
    "name": "Chart.js",
    "tagline": "8種類のグラフをHTMLに数行で追加できるシンプルライブラリ",
    "languages": ["JavaScript"],
    "tags": ["Chart", "Data", "Visualization"],
    "can_build": [
      "家計簿アプリのグラフ",
      "ゲームのスコア推移グラフ",
      "センサーデータのリアルタイム表示",
      "成績管理ダッシュボード"
    ],
    "link": "https://www.chartjs.org/"
  },
  {
    "name": "anime.js",
    "tagline": "CSS・SVG・DOMを軽量・高性能にアニメーション制御",
    "languages": ["JavaScript"],
    "tags": ["Animation", "UI", "Creative"],
    "can_build": [
      "ページ遷移アニメーション",
      "SVGアニメーションロゴ",
      "ゲームのエフェクト演出",
      "スコアカウントアップ演出"
    ],
    "link": "https://animejs.com/"
  }
];
