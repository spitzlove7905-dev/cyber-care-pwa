// Manual records: major personal-information leaks, verified against primary announcements.
// Kept separate from the upstream automatic collection; merged at read time in [[path]].js.
export default [
 {
  "id": "f20e49d08153e043243fb1fc6256707c8d9dc10cb3da90471dd747640615f4fb",
  "eventId": "manual:https://www.benesse.co.jp/customer/bcinfo/01",
  "title": "ベネッセ：顧客情報約3,504万件分が名簿業者へ売却される",
  "organization": "ベネッセコーポレーション",
  "organizationReading": "べねっせこーぽれーしょん",
  "occurredAt": null,
  "publishedAt": "2014-07-09",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "ベネッセコーポレーションは2014年7月9日、進研ゼミや『こどもちゃれんじ』などの利用者や保護者の情報が外部に漏れたと発表しました。その後の調査で、グループ会社の業務委託先の元社員が情報を持ち出し、約3,504万件分の情報が名簿業者3社へ売却されていたことが分かりました（実際に被害を受けた件数は約2,895万件と推計されています）。クレジットカード情報が売却された事実は確認されていません。",
  "action": "パスワードは漏えいの対象ではありません。ベネッセや学校などを名乗る不審な電話・メール・郵便物には注意し、個人情報を安易に教えないでください。子どもの氏名や生年月日を知っている相手からの連絡でも、公式の窓口で確認してから対応してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "進研ゼミ・こどもちゃれんじ等のサービス登録者と保護者・子どもの氏名、性別、生年月日、郵便番号、住所、電話番号、FAX番号、出産予定日（一部）、メールアドレス（一部）。約3,504万件分が名簿業者へ売却（実態推計約2,895万件）。クレジットカード情報は含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.benesse.co.jp/customer/bcinfo/01",
    "name": "ベネッセコーポレーション公式サイト（事故概要）",
    "checkedAt": "2026-11-23"
   },
   {
    "url": "https://f.irbank.net/pdf/20140910/140120140910043128.pdf",
    "name": "ベネッセホールディングス調査報告書（2014年9月10日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "ベネッセコーポレーションは2014年7月9日、進研ゼミや『こどもちゃれんじ』などの利用者や保護者の情報が外部に漏れたと発表しました。その後の調査で、グループ会社の業務委託先の元社員が情報を持ち出し、約3,504万件分の情報が名簿業者3社へ売却されていたことが分かりました（実際に被害を受けた件数は約2,895万件と推計されています）。クレジットカード情報が売却された事実は確認されていません。",
    "action": "パスワードは漏えいの対象ではありません。ベネッセや学校などを名乗る不審な電話・メール・郵便物には注意し、個人情報を安易に教えないでください。子どもの氏名や生年月日を知っている相手からの連絡でも、公式の窓口で確認してから対応してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "c59f466a519642a184c39d3a4f1ebe279d944e62c5b5089423bba3ea4042722a",
  "eventId": "manual:https://www.mhlw.go.jp/kinkyu/dl/150603-01.pdf",
  "title": "日本年金機構：不正アクセスで年金情報約125万件が流出",
  "organization": "日本年金機構",
  "organizationReading": "にっぽんねんきんきこう",
  "occurredAt": null,
  "publishedAt": "2015-06-01",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "日本年金機構は2015年6月1日、ウイルス付きのメールによる不正アクセスで、年金加入者などの情報約125万件が外部に流出したと発表しました。流出したのは基礎年金番号と氏名、生年月日、住所の組み合わせで、年金の支給額や振込先の口座番号は含まれていません。",
  "action": "パスワードは漏えいの対象ではありません。日本年金機構や市役所などを名乗り、基礎年金番号や口座情報を聞き出そうとする電話や訪問、メールには注意してください。不審に思ったらその場で答えず、年金事務所などの公式窓口に自分から連絡して確認してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "約125万件。基礎年金番号・氏名のみ約3.1万件／基礎年金番号・氏名・生年月日約116.7万件／基礎年金番号・氏名・生年月日・住所約5.2万件。年金支給額や振込先口座番号は含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.mhlw.go.jp/kinkyu/dl/150603-01.pdf",
    "name": "厚生労働省「日本年金機構における不正アクセスによる情報流出事案に関するQ＆A」",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "日本年金機構は2015年6月1日、ウイルス付きのメールによる不正アクセスで、年金加入者などの情報約125万件が外部に流出したと発表しました。流出したのは基礎年金番号と氏名、生年月日、住所の組み合わせで、年金の支給額や振込先の口座番号は含まれていません。",
    "action": "パスワードは漏えいの対象ではありません。日本年金機構や市役所などを名乗り、基礎年金番号や口座情報を聞き出そうとする電話や訪問、メールには注意してください。不審に思ったらその場で答えず、年金事務所などの公式窓口に自分から連絡して確認してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "fe411a3e86dacf2b86f8a51c96064af0bfcec0291cc3454466402ad9940ef670",
  "eventId": "manual:https://www.jal.co.jp/info/other/140924.html",
  "title": "日本航空：JALマイレージバンク会員情報の漏えい（最終報告で4,131名分を確認）",
  "organization": "日本航空（JALマイレージバンク）",
  "organizationReading": "にっぽんこうくう",
  "occurredAt": null,
  "publishedAt": "2014-09-24",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "日本航空は2014年9月24日、JALマイレージバンクの会員情報が漏れた可能性があると発表しました。当初は最大約75万件の可能性とされましたが、2015年1月21日の最終報告で、実際に漏えいが確認されたのは会員4,131名分と確定しました。クレジットカード番号とJMBパスワードの漏えいはありませんでした。",
  "action": "JMBパスワードは漏えいの対象ではありません。JALを名乗るメールや電話で、会員番号や個人情報を聞き出そうとする連絡には注意してください。心当たりのない連絡は、公式サイトや公式の窓口で確認してから対応してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "漏えいが確認されたのはJMB会員4,131名分（初報では最大約75万件の可能性）。会員番号、入会年月日、氏名、生年月日、性別、自宅の郵便番号・住所・電話番号・FAX番号、勤務先情報、メールアドレス。クレジットカード番号とJMBパスワードは含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.jal.co.jp/info/other/140924.html",
    "name": "日本航空 公式発表（最終報告）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "日本航空は2014年9月24日、JALマイレージバンクの会員情報が漏れた可能性があると発表しました。当初は最大約75万件の可能性とされましたが、2015年1月21日の最終報告で、実際に漏えいが確認されたのは会員4,131名分と確定しました。クレジットカード番号とJMBパスワードの漏えいはありませんでした。",
    "action": "JMBパスワードは漏えいの対象ではありません。JALを名乗るメールや電話で、会員番号や個人情報を聞き出そうとする連絡には注意してください。心当たりのない連絡は、公式サイトや公式の窓口で確認してから対応してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "57c2c7c25c25bed23663ce4e9e925d3f8cdd84b8c1e22e35f1223cb85fe2fb58",
  "eventId": "manual:https://www.uniqlo.com/jp/ja/contents/corp/press-release/2019/05/19051409_uniqlo.html",
  "title": "ユニクロ・GU公式オンラインストア：不正ログイン461,091件、個人情報が閲覧された可能性",
  "organization": "ファーストリテイリング（ユニクロ・GU）",
  "organizationReading": "ふぁーすとりていりんぐ",
  "occurredAt": null,
  "publishedAt": "2019-05-13",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "ファーストリテイリングは2019年5月、ユニクロとGUの公式オンラインストアで、461,091件のアカウントに不正なログインがあったと発表しました。登録していた氏名や住所、購入履歴などが、第三者に見られた可能性があります。ユニクロ・GUからパスワードそのものが漏れたわけではありません。",
  "action": "この件はパスワードの漏えいではなく不正ログインです。ただし、他のサービスと同じパスワードを使い回していると、同じようにログインされるおそれがあります。ユニクロ・GUや他のサービスで使い回しているパスワードがあれば、変更してください。ユニクロ・GUを名乗る不審なメールにも注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "不正ログインが確認された461,091件のアカウントについて、氏名、住所、電話番号・携帯電話番号、メールアドレス、性別、生年月日、購入履歴、配送先情報、クレジットカード情報の一部（カード名義人・有効期限・番号の一部）、『マイサイズ』登録情報（氏名・サイズ）が閲覧された可能性",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.uniqlo.com/jp/ja/contents/corp/press-release/2019/05/19051409_uniqlo.html",
    "name": "ファーストリテイリング公式プレスリリース（2019年5月）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "ファーストリテイリングは2019年5月、ユニクロとGUの公式オンラインストアで、461,091件のアカウントに不正なログインがあったと発表しました。登録していた氏名や住所、購入履歴などが、第三者に見られた可能性があります。ユニクロ・GUからパスワードそのものが漏れたわけではありません。",
    "action": "この件はパスワードの漏えいではなく不正ログインです。ただし、他のサービスと同じパスワードを使い回していると、同じようにログインされるおそれがあります。ユニクロ・GUや他のサービスで使い回しているパスワードがあれば、変更してください。ユニクロ・GUを名乗る不審なメールにも注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "35f7ad49167c11c4b3f4344f10a16e31acf115d99089654844969202ccf32480",
  "eventId": "manual:https://www.nintendo.co.jp/support/information/2020/0424.html",
  "title": "任天堂：ニンテンドーネットワークID（NNID）合計約30万アカウントに不正ログインの可能性",
  "organization": "任天堂",
  "organizationReading": "にんてんどう",
  "occurredAt": null,
  "publishedAt": "2020-04-24",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "任天堂は2020年4月24日、ニンテンドーネットワークID（NNID）に不正なログインを受けた可能性があると発表しました。当初は約16万アカウントとされましたが、追加調査で約14万アカウントが分かり、合計約30万アカウントになりました。クレジットカード情報は含まれていません。実際に不正な取引が行われた可能性があるのは全体の1％未満とされています。",
  "action": "この件はパスワードの漏えいではなく不正ログインです。ニンテンドーアカウントでは二段階認証を設定してください。また、NNIDやニンテンドーアカウントと同じパスワードを他のサービスで使い回していた人は、そのパスワードを変更してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "合計約30万アカウント。NNIDのニックネーム、生年月日、国／地域、メールアドレス。連携するニンテンドーアカウントの氏名、生年月日、性別、国／地域、メールアドレスも閲覧された可能性。クレジットカード番号は含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.nintendo.co.jp/support/information/2020/0424.html",
    "name": "任天堂 公式サポート発表（2020年4月24日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "任天堂は2020年4月24日、ニンテンドーネットワークID（NNID）に不正なログインを受けた可能性があると発表しました。当初は約16万アカウントとされましたが、追加調査で約14万アカウントが分かり、合計約30万アカウントになりました。クレジットカード情報は含まれていません。実際に不正な取引が行われた可能性があるのは全体の1％未満とされています。",
    "action": "この件はパスワードの漏えいではなく不正ログインです。ニンテンドーアカウントでは二段階認証を設定してください。また、NNIDやニンテンドーアカウントと同じパスワードを他のサービスで使い回していた人は、そのパスワードを変更してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "2569aea8045d92ff958e0431168a8275c5684f6e9d2af61fa00755f793019f11",
  "eventId": "manual:https://assets.minkabu.jp/news/article_media_content/urn:newsml:tdnet.info:20201116425181/140120201116425181.pdf",
  "title": "カプコン：ランサムウェアによる不正アクセス、個人情報最大約35万件に流出の可能性",
  "organization": "カプコン",
  "organizationReading": "かぷこん",
  "occurredAt": null,
  "publishedAt": "2020-11-16",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "カプコンは2020年11月16日、ランサムウェアによる不正アクセスを受けたと発表しました。個人情報9件の流出が確認されたほか、お客様相談室の対応情報や採用応募者情報など、最大で約35万件の個人情報に流出の可能性があります。クレジットカード情報は会社が保有しておらず、流出はありません。",
  "action": "パスワードは漏えいの対象として公表されていません。カプコンを名乗り、個人情報や金銭を求める不審なメールや連絡には注意してください。過去にカプコンの相談窓口を利用したり採用に応募したりしたことがある人は、身に覚えのない連絡に特に注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "ランサムウェア",
  "damage": "流出を確認した個人情報9件。流出の可能性がある個人情報は最大約35万件（お客様相談室・家庭用ゲームサポート対応情報 約13万4千件、採用応募者情報 約12万5千件、株主名簿情報 約4万件、退職者・家族情報 約2万8千件、北米Capcom Store会員情報 約1万4千件など。このほかに人事情報 約1万4千人）。クレジットカード情報は含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://assets.minkabu.jp/news/article_media_content/urn:newsml:tdnet.info:20201116425181/140120201116425181.pdf",
    "name": "カプコン適時開示資料（2020年11月16日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "カプコンは2020年11月16日、ランサムウェアによる不正アクセスを受けたと発表しました。個人情報9件の流出が確認されたほか、お客様相談室の対応情報や採用応募者情報など、最大で約35万件の個人情報に流出の可能性があります。クレジットカード情報は会社が保有しておらず、流出はありません。",
    "action": "パスワードは漏えいの対象として公表されていません。カプコンを名乗り、個人情報や金銭を求める不審なメールや連絡には注意してください。過去にカプコンの相談窓口を利用したり採用に応募したりしたことがある人は、身に覚えのない連絡に特に注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "0e65e94ef18b80fd8549386f93d977deebc127446462f0462249534ce27f50f7",
  "eventId": "manual:https://about.paypay.ne.jp/pr/20210412/01/",
  "title": "PayPay：加盟店情報最大約2,000万件が閲覧された可能性（続報で実際にアクセスされた可能性は2,101件と判明）",
  "organization": "PayPay",
  "organizationReading": "ぺいぺい",
  "occurredAt": null,
  "publishedAt": "2020-12-07",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "PayPayは2020年12月7日、サーバーのアクセス権限の設定不備により、加盟店に関する情報が外部から見られる状態になっていたと発表しました。当初は最大で20,076,016件が閲覧された可能性とされましたが、2021年4月12日の続報で、実際にアクセスされた可能性のあるデータは2,101件だったと分かりました。一般の利用者の個人情報は対象に含まれていません。",
  "action": "一般の利用者の情報は対象ではないため、利用者が行う対応はありません。加盟店の方は、PayPayを名乗る不審な連絡に注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "加盟店の店名、住所、連絡先、代表者名、代表者生年月日、契約日、売上振込先、営業対応履歴、従業員・パートナー企業の情報など。閲覧された可能性は当初最大20,076,016件とされたが、続報で実際にアクセスされた可能性のあるデータは2,101件と判明。一般ユーザーの個人情報は含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://about.paypay.ne.jp/pr/20210412/01/",
    "name": "PayPay公式プレスリリース（2021年4月12日、調査結果）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "PayPayは2020年12月7日、サーバーのアクセス権限の設定不備により、加盟店に関する情報が外部から見られる状態になっていたと発表しました。当初は最大で20,076,016件が閲覧された可能性とされましたが、2021年4月12日の続報で、実際にアクセスされた可能性のあるデータは2,101件だったと分かりました。一般の利用者の個人情報は対象に含まれていません。",
    "action": "一般の利用者の情報は対象ではないため、利用者が行う対応はありません。加盟店の方は、PayPayを名乗る不審な連絡に注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "5ca33c9c1415acf318f10d0e8e6ee03296c3e3e9ec86513f76a72e63bb5e0752",
  "eventId": "manual:https://about.mercari.com/en/press/news/articles/20210521_incident_report/",
  "title": "メルカリ：外部ツールへの不正アクセスで口座情報など27,889件の流出を確認",
  "organization": "メルカリ",
  "organizationReading": "めるかり",
  "occurredAt": null,
  "publishedAt": "2021-05-21",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "メルカリは2021年5月21日、利用していた外部ツール『Codecov』への不正アクセスが原因で、情報が流出したと発表しました。流出が確認されたのは合計27,889件で、売上金の振込先の口座情報17,085件が含まれます。",
  "action": "パスワードは漏えいの対象として公表されていません。口座情報を登録していた人は、口座の入出金に身に覚えのない動きがないか確認してください。メルカリを名乗る不審なメールやSMSのリンクは開かないでください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "合計27,889件。売上金の振込に関する口座情報（銀行コード、支店コード、口座番号、口座名義人、振込金額）17,085件、カスタマーサービス対応情報（氏名、住所、メールアドレス、電話番号、問い合わせ内容）217件、イベント参加者情報6件、メルペイ加盟店・取引先情報7,966件、従業員情報2,615件。あわせてソースコードの一部も流出",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://about.mercari.com/en/press/news/articles/20210521_incident_report/",
    "name": "メルカリ公式プレスリリース（2021年5月21日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "メルカリは2021年5月21日、利用していた外部ツール『Codecov』への不正アクセスが原因で、情報が流出したと発表しました。流出が確認されたのは合計27,889件で、売上金の振込先の口座情報17,085件が含まれます。",
    "action": "パスワードは漏えいの対象として公表されていません。口座情報を登録していた人は、口座の入出金に身に覚えのない動きがないか確認してください。メルカリを名乗る不審なメールやSMSのリンクは開かないでください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "c69009983daea0578760608c41ce647461e3e37befdd2120bb8167cdd90d6e8b",
  "eventId": "manual:https://www.aflac.co.jp/news_pdf/2023011001.pdf",
  "title": "アフラック生命保険：委託先への不正アクセスで契約者1,323,468人分の流出を確認",
  "organization": "アフラック生命保険",
  "organizationReading": "あふらっくせいめいほけん",
  "occurredAt": null,
  "publishedAt": "2023-01-10",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "アフラック生命保険は2023年1月10日、業務委託先の業者のサーバーが不正アクセスを受け、『新がん保険』『スーパーがん保険』などの契約者1,323,468人分の情報が流出したと発表しました。情報が漏えいサイトに載っていたことも確認されています。会社は、流出した項目だけでは個人を特定できないと説明しています。",
  "action": "パスワードは漏えいの対象ではありません。アフラックを名乗り、保険の見直しや手続きを理由に個人情報や口座情報を聞き出そうとする電話やメールには注意してください。不審な連絡は、公式の窓口に自分から連絡して確認してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "『新がん保険』『スーパーがん保険』『スーパーがん保険Vタイプ』の契約者1,323,468人分（データ件数延べ3,158,199件）。姓のみ（漢字、カナ）、年齢、性別、証券番号、加入保険種類番号、保障額、保険料",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.aflac.co.jp/news_pdf/2023011001.pdf",
    "name": "アフラック生命保険 公式発表（2023年1月10日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "アフラック生命保険は2023年1月10日、業務委託先の業者のサーバーが不正アクセスを受け、『新がん保険』『スーパーがん保険』などの契約者1,323,468人分の情報が流出したと発表しました。情報が漏えいサイトに載っていたことも確認されています。会社は、流出した項目だけでは個人を特定できないと説明しています。",
    "action": "パスワードは漏えいの対象ではありません。アフラックを名乗り、保険の見直しや手続きを理由に個人情報や口座情報を聞き出そうとする電話やメールには注意してください。不審な連絡は、公式の窓口に自分から連絡して確認してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "aeda37f6e6036a3695318be19ac28dee327982d9188731df1ebf7becf823ff11",
  "eventId": "manual:https://www.ntt-west.co.jp/news/2310/231017a.html",
  "title": "NTT西日本グループ：元派遣社員による持ち出しで委託元69団体・約928万件の流出を確認",
  "organization": "NTT西日本グループ",
  "organizationReading": "えぬてぃーてぃーにしにっぽんぐるーぷ",
  "occurredAt": null,
  "publishedAt": "2023-10-17",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "NTT西日本グループは2023年10月17日、コールセンター業務の運用保守をしていた元派遣社員が、顧客情報を持ち出していたと発表しました。2024年2月29日のグループ報告では、委託元69団体分・約928万件の持ち出しが確認され、一部は名簿業者へ流れていたことが分かりました。持ち出しは約10年間続いていたとされています。決済に関する情報やパスワードは含まれていません。",
  "action": "パスワードは漏えいの対象ではありません。流出した氏名や電話番号を使った、NTTや委託元の企業を名乗る不審な電話や訪問、メールに注意してください。個人情報や契約内容を聞き出そうとする連絡には、その場で答えず公式の窓口で確認してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "コールセンター業務の委託元69団体分のお客様情報 約928万件（うちNTT西日本自身のお客様情報は約120万件）。氏名、住所、電話番号、生年月日、メールアドレス、サービス種別・回線ID等（委託元により異なる）。決済関連情報やパスワードは含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.ntt-west.co.jp/news/2310/231017a.html",
    "name": "NTT西日本 公式発表（2023年10月17日）",
    "checkedAt": "2026-11-23"
   },
   {
    "url": "https://www.ntt-west.co.jp/news/2402/pdf/240229a_1.pdf?v=20261114080150",
    "name": "NTT西日本グループ報告（2024年2月29日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "NTT西日本グループは2023年10月17日、コールセンター業務の運用保守をしていた元派遣社員が、顧客情報を持ち出していたと発表しました。2024年2月29日のグループ報告では、委託元69団体分・約928万件の持ち出しが確認され、一部は名簿業者へ流れていたことが分かりました。持ち出しは約10年間続いていたとされています。決済に関する情報やパスワードは含まれていません。",
    "action": "パスワードは漏えいの対象ではありません。流出した氏名や電話番号を使った、NTTや委託元の企業を名乗る不審な電話や訪問、メールに注意してください。個人情報や契約内容を聞き出そうとする連絡には、その場で答えず公式の窓口で確認してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "5ee476fcb7a0d3271e83ea52792654e7638883fda0f9becae3a8ded3f9bd5f89",
  "eventId": "manual:https://www.lycorp.co.jp/ja/news/announcements/007712/",
  "title": "LINEヤフー：不正アクセスで個人データ合計519,506件の漏えい（可能性を含む）",
  "organization": "LINEヤフー",
  "organizationReading": "らいんやふー",
  "occurredAt": null,
  "publishedAt": "2023-11-27",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "LINEヤフーは2023年11月27日、関係会社の委託先のパソコンがウイルスに感染したことをきっかけに、不正アクセスを受けたと発表しました。当初は合計約44万件（可能性を含む）とされましたが、2024年2月14日の最終調査結果では合計519,506件になりました。LINEアプリのトーク内容や、口座情報、クレジットカード情報は含まれていません。",
  "action": "パスワードは漏えいの対象として公表されていません。LINEヤフーやLINEを名乗る不審なメールやメッセージのリンクは開かず、個人情報を入力しないでください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "合計519,506件（ユーザーに関する個人データ302,980件、取引先等に関する個人データ86,211件、従業者等に関する個人データ130,315件）。LINEユーザー内部識別子に紐づくサービス利用履歴など（うち通信の秘密に該当する情報22,239件）、取引先のメールアドレス等、従業者の氏名・社員番号・メールアドレス等。口座情報、クレジットカード情報、トーク内容は含まれていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.lycorp.co.jp/ja/news/announcements/007712/",
    "name": "LINEヤフー 公式発表",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "LINEヤフーは2023年11月27日、関係会社の委託先のパソコンがウイルスに感染したことをきっかけに、不正アクセスを受けたと発表しました。当初は合計約44万件（可能性を含む）とされましたが、2024年2月14日の最終調査結果では合計519,506件になりました。LINEアプリのトーク内容や、口座情報、クレジットカード情報は含まれていません。",
    "action": "パスワードは漏えいの対象として公表されていません。LINEヤフーやLINEを名乗る不審なメールやメッセージのリンクは開かず、個人情報を入力しないでください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "c76932a93288f15a91f3e2f99dfa94dfda0491752c0653aa8ba844ed53225abf",
  "eventId": "manual:https://www.kadokawa.co.jp/topics/12088/",
  "title": "KADOKAWA・ドワンゴ：ランサムウェア攻撃で254,241人の個人情報の外部漏洩を確認",
  "organization": "KADOKAWA・ドワンゴ",
  "organizationReading": "かどかわ・どわんご",
  "occurredAt": null,
  "publishedAt": "2024-08-05",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "KADOKAWAとドワンゴは2024年8月5日、ランサムウェア攻撃の調査結果を発表し、合計254,241人の個人情報が外部に漏れたことを確認したと公表しました。対象には、ドワンゴの取引先やクリエイター、角川ドワンゴ学園の生徒・保護者、従業員などの情報が含まれます。ニコニコの利用者のアカウント情報（メールアドレス、パスワード）とクレジットカード情報の漏洩は確認されていません。",
  "action": "ニコニコのパスワードやクレジットカード情報は漏えいの対象ではありません。口座情報が対象に含まれる人は、口座の動きに身に覚えのないものがないか確認してください。KADOKAWAやドワンゴを名乗る不審な連絡にも注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "ランサムウェア",
  "damage": "合計254,241人。ドワンゴの取引先・クリエイター等の氏名、生年月日、住所、電話番号、メールアドレス、口座情報など。角川ドワンゴ学園（N中等部・N高・S高）の在校生・卒業生・保護者等の氏名、生年月日、住所、電話番号、メールアドレス、学歴・学生情報など。従業員・元従業員・面接者の情報。ニコニコユーザーのアカウント情報とクレジットカード情報の漏洩は確認されていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.kadokawa.co.jp/topics/12088/",
    "name": "KADOKAWA 公式発表（2024年8月5日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "KADOKAWAとドワンゴは2024年8月5日、ランサムウェア攻撃の調査結果を発表し、合計254,241人の個人情報が外部に漏れたことを確認したと公表しました。対象には、ドワンゴの取引先やクリエイター、角川ドワンゴ学園の生徒・保護者、従業員などの情報が含まれます。ニコニコの利用者のアカウント情報（メールアドレス、パスワード）とクレジットカード情報の漏洩は確認されていません。",
    "action": "ニコニコのパスワードやクレジットカード情報は漏えいの対象ではありません。口座情報が対象に含まれる人は、口座の動きに身に覚えのないものがないか確認してください。KADOKAWAやドワンゴを名乗る不審な連絡にも注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "784dd48d198f300458ac76c777b92f299ccd2901a6b0161e14f3383c03b97665",
  "eventId": "manual:https://blog.us.playstation.com/2011/04/26/update-on-playstation-network-and-qriocity/",
  "title": "ソニー：PlayStation Network全アカウント（約7,700万）の個人情報が不正に取得される",
  "organization": "ソニー（PlayStation Network／Qriocity）",
  "organizationReading": "そにー",
  "occurredAt": null,
  "publishedAt": "2011-04-26",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "ソニーは2011年4月26日、PlayStation NetworkとQriocityへの不正侵入で、利用者の個人情報が不正に取得されたと発表しました。対象は全世界の登録アカウントで、約7,700万アカウントの情報が取られたと説明されています。クレジットカード情報については、取得された証拠はないものの、可能性は否定できないとされました。日本の利用者も対象に含まれます。",
  "action": "PlayStation Networkのパスワードが対象に含まれます。今も当時と同じパスワードをPlayStationや他のサービスで使い続けている人は、変更してください。ソニーを名乗る不審なメールにも注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "全登録アカウント（約7,700万）。氏名、住所（市区町村・都道府県・郵便番号）、国、メールアドレス、生年月日、PlayStation Network／Qriocityのパスワードとログイン、ハンドル／PSNオンラインID。購入履歴、請求先住所、パスワードのセキュリティ質問への回答も取得された可能性。クレジットカード番号（セキュリティコードを除く）と有効期限は、取得された証拠はないが可能性は否定できないとされた",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://blog.us.playstation.com/2011/04/26/update-on-playstation-network-and-qriocity/",
    "name": "PlayStation.Blog 公式発表（2011年4月26日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "ソニーは2011年4月26日、PlayStation NetworkとQriocityへの不正侵入で、利用者の個人情報が不正に取得されたと発表しました。対象は全世界の登録アカウントで、約7,700万アカウントの情報が取られたと説明されています。クレジットカード情報については、取得された証拠はないものの、可能性は否定できないとされました。日本の利用者も対象に含まれます。",
    "action": "PlayStation Networkのパスワードが対象に含まれます。今も当時と同じパスワードをPlayStationや他のサービスで使い続けている人は、変更してください。ソニーを名乗る不審なメールにも注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "7ab5ca5b34dfe45e774a3cc5cca6d7cfc5a8dd766e442e8ad068bb3fb86b92e1",
  "eventId": "manual:https://www.sec.gov/Archives/edgar/data/732712/000073271217000003/a2017_10x3xoathxexhibitx991.htm",
  "title": "米Yahoo：2013年のデータ窃盗で全30億アカウントが影響（2014年分は少なくとも5億アカウント）",
  "organization": "Yahoo（米Yahoo）",
  "organizationReading": "やふー",
  "occurredAt": null,
  "publishedAt": "2016-12-14",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "米Yahooは、2013年8月に起きたデータ窃盗について2016年12月に公表し、当初は10億件超のアカウントが影響を受けたと発表しました。その後の調査で、2017年10月には、2013年当時に存在した全30億アカウントが影響を受けたと確定しました。また、2014年後半の別の侵入では、少なくとも5億アカウントの情報が対象になりました。対象は米Yahooのアカウントで、日本のYahoo! JAPANとは別のサービスです。",
  "action": "米Yahooのパスワード（ハッシュ化されたもの）が対象に含まれます。米Yahoo（Yahoo Mailなど）を当時使っていて、今も同じパスワードを使い続けている人は、パスワードとセキュリティ質問の回答を変更してください。同じパスワードを他のサービスで使い回している場合も、あわせて変更してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "2013年分は全30億アカウント（2013年当時）。2014年分は少なくとも5億アカウント。氏名、メールアドレス、電話番号、生年月日、ハッシュ化されたパスワード（MD5）、場合により暗号化済みまたは未暗号化のセキュリティ質問と回答。そのまま読める形のパスワード、支払いカード情報、銀行口座情報は盗まれていないとされた",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.sec.gov/Archives/edgar/data/732712/000073271217000003/a2017_10x3xoathxexhibitx991.htm",
    "name": "Yahoo公式発表（2017年10月3日、SEC提出資料）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "米Yahooは、2013年8月に起きたデータ窃盗について2016年12月に公表し、当初は10億件超のアカウントが影響を受けたと発表しました。その後の調査で、2017年10月には、2013年当時に存在した全30億アカウントが影響を受けたと確定しました。また、2014年後半の別の侵入では、少なくとも5億アカウントの情報が対象になりました。対象は米Yahooのアカウントで、日本のYahoo! JAPANとは別のサービスです。",
    "action": "米Yahooのパスワード（ハッシュ化されたもの）が対象に含まれます。米Yahoo（Yahoo Mailなど）を当時使っていて、今も同じパスワードを使い続けている人は、パスワードとセキュリティ質問の回答を変更してください。同じパスワードを他のサービスで使い回している場合も、あわせて変更してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "c354f846b982398159dfd8ebe858a3f5c49723ea6290d8f01e36a43a48cf9b96",
  "eventId": "manual:https://blog.adobe.com/en/publish/2013/10/03/important-customer-security-announcement",
  "title": "Adobe：顧客情報約290万人分の持ち出しを確認、暗号化パスワードにもアクセス",
  "organization": "Adobe",
  "organizationReading": "あどび",
  "occurredAt": null,
  "publishedAt": "2013-10-03",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "Adobeは2013年10月3日、約290万人の顧客に関する情報がシステムから持ち出されたと発表しました。あわせて、顧客IDと暗号化されたパスワードへのアクセスがあったことも公表しています。なお、その後の報道では、実際には約3,800万人のアクティブユーザーの認証情報が含まれていたとAdobe広報が明らかにしたとされていますが、公式ブログでの数字の訂正発表は確認できていません。",
  "action": "Adobe IDの暗号化パスワードが対象に含まれます。当時から同じパスワードをAdobeや他のサービスで使い続けている人は、変更してください。対象となった人は、クレジットカードの利用明細に身に覚えのない請求がないか確認してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "約290万人分の顧客情報（公式発表）。顧客名、暗号化されたクレジットカード／デビットカード番号、有効期限、注文に関する情報、Adobe ID、暗号化パスワード。復号されたカード番号が持ち出されたとは考えていないとされた",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://blog.adobe.com/en/publish/2013/10/03/important-customer-security-announcement",
    "name": "Adobe公式ブログ（2013年10月3日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "Adobeは2013年10月3日、約290万人の顧客に関する情報がシステムから持ち出されたと発表しました。あわせて、顧客IDと暗号化されたパスワードへのアクセスがあったことも公表しています。なお、その後の報道では、実際には約3,800万人のアクティブユーザーの認証情報が含まれていたとAdobe広報が明らかにしたとされていますが、公式ブログでの数字の訂正発表は確認できていません。",
    "action": "Adobe IDの暗号化パスワードが対象に含まれます。当時から同じパスワードをAdobeや他のサービスで使い続けている人は、変更してください。対象となった人は、クレジットカードの利用明細に身に覚えのない請求がないか確認してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "6179ce0c13b9ded6bc03001032035440506d5924b7a7d8092641f176ac53957f",
  "eventId": "manual:https://www.sec.gov/Archives/edgar/data/1065088/000106508814000097/exhibit991-521pressrelease.htm",
  "title": "eBay：ユーザーデータベースへの不正アクセス、全ユーザーにパスワード変更を要請",
  "organization": "eBay",
  "organizationReading": "いーべい",
  "occurredAt": null,
  "publishedAt": "2014-05-21",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "eBayは2014年5月21日、利用者のデータベースが不正アクセスを受けたと発表し、全ユーザーにパスワードの変更を求めました。対象者数は公式発表では示されていません。金融情報は含まれておらず、PayPalの情報への不正アクセスの証拠もないと説明されています。ユーザーアカウントの不正利用の証拠もないとされました。",
  "action": "eBayの暗号化パスワードが対象に含まれます。当時から同じパスワードをeBayで使い続けている人は、変更してください。同じパスワードを他のサービスで使い回している場合も、あわせて変更してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "氏名、暗号化パスワード、メールアドレス、住所、電話番号、生年月日。金融情報は含まれず、PayPal情報への不正アクセスの証拠もないとされた（対象者数は公式発表で明示されていない）",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.sec.gov/Archives/edgar/data/1065088/000106508814000097/exhibit991-521pressrelease.htm",
    "name": "eBay公式プレスリリース（2014年5月21日、SEC提出資料）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "eBayは2014年5月21日、利用者のデータベースが不正アクセスを受けたと発表し、全ユーザーにパスワードの変更を求めました。対象者数は公式発表では示されていません。金融情報は含まれておらず、PayPalの情報への不正アクセスの証拠もないと説明されています。ユーザーアカウントの不正利用の証拠もないとされました。",
    "action": "eBayの暗号化パスワードが対象に含まれます。当時から同じパスワードをeBayで使い続けている人は、変更してください。同じパスワードを他のサービスで使い回している場合も、あわせて変更してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "2df0a592bf768b7b7e2b6a6d60bf106f32a69e317e962013bb00eb730b06764e",
  "eventId": "manual:https://blog.dropbox.com/topics/company/resetting-passwords-to-keep-your-files-safe",
  "title": "Dropbox：2012年の認証情報リスト（6,800万件）の実在を公式が認める",
  "organization": "Dropbox",
  "organizationReading": "どろっぷぼっくす",
  "occurredAt": null,
  "publishedAt": "2016-08-25",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "Dropboxは2016年8月、2012年の事案に関連する『6,800万件のDropbox認証情報』のリストが出回っていることについて、メールアドレスとハッシュ化されたパスワードのリストは本物であることを認めました。あわせて、2012年半ば以前に登録し、それ以降パスワードを変えていない利用者には、パスワードの強制リセットを行ったとしています。Dropboxアカウントへの不正アクセスの兆候はないと説明されています。",
  "action": "Dropboxのパスワード（ハッシュ化されたもの）が対象に含まれます。2012年以前から同じパスワードを使い続けている人は、Dropboxのパスワードを変更し、二段階認証を設定してください。同じパスワードを他のサービスで使い回すこともやめてください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "2012年のものとされる認証情報6,800万件。メールアドレス、ハッシュ化（bcryptおよびSHA1）・ソルト付きパスワード",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://blog.dropbox.com/topics/company/resetting-passwords-to-keep-your-files-safe",
    "name": "Dropbox公式ブログ（2016年8月25日、8月31日更新）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "Dropboxは2016年8月、2012年の事案に関連する『6,800万件のDropbox認証情報』のリストが出回っていることについて、メールアドレスとハッシュ化されたパスワードのリストは本物であることを認めました。あわせて、2012年半ば以前に登録し、それ以降パスワードを変えていない利用者には、パスワードの強制リセットを行ったとしています。Dropboxアカウントへの不正アクセスの兆候はないと説明されています。",
    "action": "Dropboxのパスワード（ハッシュ化されたもの）が対象に含まれます。2012年以前から同じパスワードを使い続けている人は、Dropboxのパスワードを変更し、二段階認証を設定してください。同じパスワードを他のサービスで使い回すこともやめてください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "8676d1aa1818c36ceb86084bf1d30cb6441e1deb15b3e03b4ffe138fc22dde97",
  "eventId": "manual:https://help.uber.com/en/riders/article/information-about-2016-data-security-incident?nodeId=411afbed-a2e1-4c2d-8d76-48e37bcf7bf9",
  "title": "Uber：世界約5,700万人分の個人情報がダウンロードされていた（2016年の事案を2017年に公表）",
  "organization": "Uber",
  "organizationReading": "うーばー",
  "occurredAt": null,
  "publishedAt": "2017-11-21",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "Uberは2017年11月21日、2016年10月に起きた情報漏えいを公表しました。世界で約5,700万人の利用者（乗客とドライバー）の氏名やメールアドレスなどがダウンロードされていたことが分かりました。会社が約1年間公表せず、攻撃者に10万ドルを支払ってデータを削除させていたことも、あわせて認めています。当時、日本でのUberの配車サービスは限定的で、日本の利用者が対象に含まれたかは公式発表で示されていません。",
  "action": "パスワードは漏えいの対象ではありません。海外でUberを使ったことがある人は、Uberを名乗る不審なメールや電話に注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "世界で約5,700万人の利用者・ドライバーの氏名、メールアドレス、携帯電話番号。米国のドライバー約60万人については氏名と運転免許証番号。移動履歴、クレジットカード番号、銀行口座番号、社会保障番号、生年月日がダウンロードされた兆候はないとされた",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://help.uber.com/en/riders/article/information-about-2016-data-security-incident?nodeId=411afbed-a2e1-4c2d-8d76-48e37bcf7bf9",
    "name": "Uber公式ヘルプページ（2016年データセキュリティ事案について）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "Uberは2017年11月21日、2016年10月に起きた情報漏えいを公表しました。世界で約5,700万人の利用者（乗客とドライバー）の氏名やメールアドレスなどがダウンロードされていたことが分かりました。会社が約1年間公表せず、攻撃者に10万ドルを支払ってデータを削除させていたことも、あわせて認めています。当時、日本でのUberの配車サービスは限定的で、日本の利用者が対象に含まれたかは公式発表で示されていません。",
    "action": "パスワードは漏えいの対象ではありません。海外でUberを使ったことがある人は、Uberを名乗る不審なメールや電話に注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "b7541f43330e96fee47e80e5304199fbc8ca0790cadaff62913ab02c3bda61b1",
  "eventId": "manual:https://www.sec.gov/Archives/edgar/data/1048286/000162828018014745/a2018ex99.htm",
  "title": "Marriott：Starwood予約データベースへの不正アクセス、レコード上限約3億8,300万件",
  "organization": "Marriott（Starwood）",
  "organizationReading": "まりおっと",
  "occurredAt": null,
  "publishedAt": "2018-11-30",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "Marriottは2018年11月30日、Starwood系列ホテルの予約データベースに不正アクセスがあったと発表しました。当初は最大約5億人のゲスト分とされましたが、2019年1月4日の続報で、対象レコードの上限は約3億8,300万件に修正されました（重複を含む数で、実際のゲスト数はこれより少ないと説明されています）。Starwoodのネットワークには2014年から不正アクセスがあったとされています。シェラトンやウェスティンなど、日本のホテルの宿泊客の情報も対象に含まれ得ます。",
  "action": "パスワードは漏えいの対象として公表されていません。2018年以前にStarwood系列ホテルに泊まったことがある人は、Marriottを名乗る不審な連絡に注意し、支払いに使ったカードの明細に身に覚えのない請求がないか確認してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "対象レコード上限約3億8,300万件（重複を含む）。約3億2,700万人分については、氏名、住所、電話番号、メールアドレス、パスポート番号、SPGアカウント情報、生年月日、性別、到着・出発情報、予約日、連絡先の希望などの組み合わせ。平文のパスポート番号 約525万件、暗号化された支払いカード 約860万件",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.sec.gov/Archives/edgar/data/1048286/000162828018014745/a2018ex99.htm",
    "name": "Marriott公式発表（2018年11月30日、SEC提出資料）",
    "checkedAt": "2026-11-23"
   },
   {
    "url": "https://www.sec.gov/Archives/edgar/data/1048286/000162828019000090/mar201901ex99.htm",
    "name": "Marriott公式続報（2019年1月4日、SEC提出資料）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "Marriottは2018年11月30日、Starwood系列ホテルの予約データベースに不正アクセスがあったと発表しました。当初は最大約5億人のゲスト分とされましたが、2019年1月4日の続報で、対象レコードの上限は約3億8,300万件に修正されました（重複を含む数で、実際のゲスト数はこれより少ないと説明されています）。Starwoodのネットワークには2014年から不正アクセスがあったとされています。シェラトンやウェスティンなど、日本のホテルの宿泊客の情報も対象に含まれ得ます。",
    "action": "パスワードは漏えいの対象として公表されていません。2018年以前にStarwood系列ホテルに泊まったことがある人は、Marriottを名乗る不審な連絡に注意し、支払いに使ったカードの明細に身に覚えのない請求がないか確認してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "fb36b456e4601867c01171e2d33dc86a035914bcd29986cf2f32965667a6cb2e",
  "eventId": "manual:https://about.fb.com/news/2021/04/facts-on-news-reports-about-facebook-data/",
  "title": "Facebook：2019年以前に収集された約5億3,000万人以上のプロフィール情報が流通",
  "organization": "Facebook（Meta）",
  "organizationReading": "ふぇいすぶっく",
  "occurredAt": null,
  "publishedAt": "2021-04-06",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "Facebookは2021年4月6日、約5億3,000万人以上の利用者の情報が出回っているという報道について、公式ブログで説明しました。情報はシステムへの侵入ではなく、2019年9月より前に、連絡先を取り込む機能を悪用してプロフィールから集められた（スクレイピングされた）ものだとしています。金融情報、健康情報、パスワードは含まれていないと説明されています。日本の利用者分が含まれるかどうかは、公式発表では示されていません。",
  "action": "パスワードは漏えいの対象ではありません。電話番号やメールアドレスが知られている前提で、FacebookやMetaを名乗る不審なメール・SMS・電話のリンクは開かず、個人情報や認証コードを入力しないでください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "約5億3,000万人以上のプロフィールに含まれていた限定的な情報（電話番号、Facebook ID、氏名、所在地、生年月日、メールアドレスなどがデータセットに含まれていたと報じられる）。金融情報、健康情報、パスワードは含まれていないとされた",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://about.fb.com/news/2021/04/facts-on-news-reports-about-facebook-data/",
    "name": "Facebook（Meta）公式ブログ（2021年4月6日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "Facebookは2021年4月6日、約5億3,000万人以上の利用者の情報が出回っているという報道について、公式ブログで説明しました。情報はシステムへの侵入ではなく、2019年9月より前に、連絡先を取り込む機能を悪用してプロフィールから集められた（スクレイピングされた）ものだとしています。金融情報、健康情報、パスワードは含まれていないと説明されています。日本の利用者分が含まれるかどうかは、公式発表では示されていません。",
    "action": "パスワードは漏えいの対象ではありません。電話番号やメールアドレスが知られている前提で、FacebookやMetaを名乗る不審なメール・SMS・電話のリンクは開かず、個人情報や認証コードを入力しないでください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "57a96bd5e5fbabdd5cfab137dd6bb70f12407f5a68decfb5f90dc5ec450d6488",
  "eventId": "manual:https://blog.lastpass.com/posts/notice-of-recent-security-incident",
  "title": "LastPass：顧客のパスワード保管庫データのバックアップがコピーされる",
  "organization": "LastPass",
  "organizationReading": "らすとぱす",
  "occurredAt": null,
  "publishedAt": "2022-12-22",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "LastPassは2022年12月22日、不正アクセスにより、顧客のパスワード保管庫（ボールト）データのバックアップがコピーされたと発表しました。保管庫の中身のうち、WebサイトのURLは暗号化されていませんが、ユーザー名やパスワードなどは各利用者のマスターパスワードで暗号化されており、マスターパスワード自体はLastPassに保存されていないと説明されています。影響を受けた顧客の数は公式には公表されていません。",
  "action": "保管庫のデータが対象に含まれます。マスターパスワードが短い、または他のサービスと使い回していた人は、マスターパスワードを変更してください。あわせて、銀行やメールなど大切なサービスのパスワードは、保管庫の中で個別に変更することを検討してください。二段階認証も設定してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "基本的な顧客アカウント情報と関連メタデータ（会社名、エンドユーザー名、請求先住所、メールアドレス、電話番号、IPアドレス）。あわせて顧客ボールトデータのバックアップ（暗号化されていないWebサイトURLと、完全に暗号化されたユーザー名・パスワード、セキュアメモ、フォーム入力データ）",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://blog.lastpass.com/posts/notice-of-recent-security-incident",
    "name": "LastPass公式ブログ（2022年12月22日更新）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "LastPassは2022年12月22日、不正アクセスにより、顧客のパスワード保管庫（ボールト）データのバックアップがコピーされたと発表しました。保管庫の中身のうち、WebサイトのURLは暗号化されていませんが、ユーザー名やパスワードなどは各利用者のマスターパスワードで暗号化されており、マスターパスワード自体はLastPassに保存されていないと説明されています。影響を受けた顧客の数は公式には公表されていません。",
    "action": "保管庫のデータが対象に含まれます。マスターパスワードが短い、または他のサービスと使い回していた人は、マスターパスワードを変更してください。あわせて、銀行やメールなど大切なサービスのパスワードは、保管庫の中で個別に変更することを検討してください。二段階認証も設定してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "286b7109b87a30d727cfbb9a20cdc013f4ce228293e704a399c755da566066a2",
  "eventId": "manual:https://www.sec.gov/Archives/edgar/data/1335258/000133525824000081/lyv-20240520.htm",
  "title": "Ticketmaster（Live Nation）：第三者クラウドデータベースへの不正活動を確認、影響人数は公式未公表",
  "organization": "Live Nation／Ticketmaster",
  "organizationReading": "らいぶねーしょん／ちけっとますたー",
  "occurredAt": null,
  "publishedAt": "2024-05-31",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "Live Nationは2024年5月31日、Ticketmasterなどが使う第三者のクラウドデータベースで不正な活動があったと、米証券当局への提出資料で公表しました。犯罪グループが『会社のユーザーデータ』と称するものを売りに出したとされていますが、攻撃者側が主張した約5億6,000万人という数字を会社は確認しておらず、影響を受けた人数は公式には公表されていません。顧客向けの通知では、米国・カナダ・メキシコでチケットを買った一部の顧客のメールアドレスや電話番号、暗号化された支払いカード情報などが対象になり得たと説明されています。日本の利用者が中心の対象ではありません。",
  "action": "パスワードは漏えいの対象として公表されていません。北米などでTicketmasterを使ったことがある人は、支払いに使ったカードの明細を確認し、Ticketmasterを名乗る不審な連絡に注意してください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "公式には未確定。顧客向け通知では、米国・カナダ・メキシコでチケットを購入した一部顧客のメールアドレス、電話番号、暗号化された支払いカード情報などが対象になり得たとされた（影響人数は公式未公表）",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.sec.gov/Archives/edgar/data/1335258/000133525824000081/lyv-20240520.htm",
    "name": "Live Nation Entertainment Form 8-K（2024年5月31日提出）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "Live Nationは2024年5月31日、Ticketmasterなどが使う第三者のクラウドデータベースで不正な活動があったと、米証券当局への提出資料で公表しました。犯罪グループが『会社のユーザーデータ』と称するものを売りに出したとされていますが、攻撃者側が主張した約5億6,000万人という数字を会社は確認しておらず、影響を受けた人数は公式には公表されていません。顧客向けの通知では、米国・カナダ・メキシコでチケットを買った一部の顧客のメールアドレスや電話番号、暗号化された支払いカード情報などが対象になり得たと説明されています。日本の利用者が中心の対象ではありません。",
    "action": "パスワードは漏えいの対象として公表されていません。北米などでTicketmasterを使ったことがある人は、支払いに使ったカードの明細を確認し、Ticketmasterを名乗る不審な連絡に注意してください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "8889d2b88eb31768c5c94041a6b0d1c750c4b4b4abda70da992df7018bce7979",
  "eventId": "manual:https://corp.zozo.com/information/20261120-482917/",
  "title": "ZOZO：外部サービス『KARTE』への不正アクセスで顧客情報の漏えいを確認（ZOZOTOWN約1,518万人分など）",
  "organization": "ZOZO",
  "organizationReading": "ぞぞ",
  "occurredAt": "2026-11-13",
  "publishedAt": "2026-11-20",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "ZOZOは2026年11月20日、利用している外部サービス『KARTE』への不正アクセスにより、KARTE上で管理していた顧客情報の一部が漏れたことを確認したと発表しました。対象は、ZOZOTOWNの会員ID・年齢・性別・郵便番号（約1,518万人、退会者を含む）などで、パスワードは対象に含まれていません。クレジットカード情報の漏えいと二次被害は、現時点で確認されていません。",
  "action": "パスワードは漏えいの対象ではありません。ZOZOを名乗る不審なメールやSMS、電話に注意し、リンクを開いたり添付ファイルを開いたりしないでください。ZOZOからメールなどでパスワードやクレジットカード情報を尋ねることはありません。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "ZOZOTOWNお客様情報（退会者含む）：会員ID・年齢・性別・郵便番号 約1,518万人、うちログイン名・メールアドレス・電話番号も対象 約4.7万人。WEAR by ZOZOお客様情報：会員ID・年齢・性別 約1,393万人。ZOZOTOWN出店ブランド担当者情報：会員ID・企業名・氏名 約2.4万人。パスワードは対象外。クレジットカード情報の漏えいは現時点で確認されていない",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://corp.zozo.com/information/20261120-482917/",
    "name": "ZOZO公式発表「当社利用の外部サービス「KARTE」への不正アクセスについて」（2026年11月20日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "ZOZOは2026年11月20日、利用している外部サービス『KARTE』への不正アクセスにより、KARTE上で管理していた顧客情報の一部が漏れたことを確認したと発表しました。対象は、ZOZOTOWNの会員ID・年齢・性別・郵便番号（約1,518万人、退会者を含む）などで、パスワードは対象に含まれていません。クレジットカード情報の漏えいと二次被害は、現時点で確認されていません。",
    "action": "パスワードは漏えいの対象ではありません。ZOZOを名乗る不審なメールやSMS、電話に注意し、リンクを開いたり添付ファイルを開いたりしないでください。ZOZOからメールなどでパスワードやクレジットカード情報を尋ねることはありません。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "7825ba924dc5b1938179e6673543fdc2675e65371e4d003fd0fa1471fbfee633",
  "eventId": "manual:https://www.rokkatei.co.jp/news/info/20261121-25796/",
  "title": "六花亭オンラインショップ：カード情報約8,000件に流出の可能性、不正利用1件を確認",
  "organization": "六花亭",
  "organizationReading": "ろっかてい",
  "occurredAt": "2026-10-21",
  "publishedAt": "2026-11-21",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "六花亭は2026年11月21日、オンラインショップへの不正アクセスについて第2報を発表しました。2026年10月21日夜から11月18日午前11時までにカード決済した約8,000件について、カード番号やセキュリティコードなどが流出した可能性があります。第2報では、氏名や住所、電話番号、メールアドレスも対象に加わりました。不正利用が1件確認されています。オンラインショップは停止中です。店頭での購入は対象ではありません。",
  "action": "対象期間にオンラインショップでカード決済した人は、カードの利用明細を確認し、身に覚えのない請求があれば、カード裏面に書かれた発行会社の番号へ連絡してください。カードの再発行もカード会社に相談してください。六花亭やカード会社を名乗る連絡が来ても、カード情報を教えないでください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "対象期間（2026年10月21日21時〜11月18日11時）にオンラインショップでカード決済した約8,000件。クレジットカード番号（全桁）・名義人・有効期限・セキュリティコードに加え、氏名・郵便番号・住所・電話番号・メールアドレスが流出の可能性。不正利用1件を確認",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://www.rokkatei.co.jp/news/info/20261121-25796/",
    "name": "六花亭公式発表（第2報、2026年11月21日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "六花亭は2026年11月21日、オンラインショップへの不正アクセスについて第2報を発表しました。2026年10月21日夜から11月18日午前11時までにカード決済した約8,000件について、カード番号やセキュリティコードなどが流出した可能性があります。第2報では、氏名や住所、電話番号、メールアドレスも対象に加わりました。不正利用が1件確認されています。オンラインショップは停止中です。店頭での購入は対象ではありません。",
    "action": "対象期間にオンラインショップでカード決済した人は、カードの利用明細を確認し、身に覚えのない請求があれば、カード裏面に書かれた発行会社の番号へ連絡してください。カードの再発行もカード会社に相談してください。六花亭やカード会社を名乗る連絡が来ても、カード情報を教えないでください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "7139ddbb6a1cfe14e875ebfb519fda353f16d067cfa8b3e46f4dfabb9514c484",
  "eventId": "manual:https://paydon.jp/2026/11/20/newsrelease20261120",
  "title": "Payどん：委託先への不正アクセスで個人情報251,172件の漏えいを確認、全サービス停止",
  "organization": "Payどん",
  "organizationReading": "ぺいどん",
  "occurredAt": null,
  "publishedAt": "2026-11-20",
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "sourceUpdatedAt": null,
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "鹿児島の決済アプリ『Payどん』は2026年11月20日、決済を委託しているインフキュリオンの『Wallet Station』への不正アクセスで、利用者の個人情報251,172件が漏れたと発表しました。パスワードも対象に含まれます。サービスは11月20日朝から全て停止していて、再開時期は未定です。銀行に届け出た携帯電話番号へのSMS認証があるため、漏れた情報だけではすぐに取引はできないとしています。",
  "action": "パスワード自体が漏えいの対象です。Payどんと同じパスワードを他のサービスで使っている人は、そのサービスのパスワードを変更してください。Payどん自体のパスワードは、サービスが再開してから変更してください。Payどんや銀行を名乗るメール・SMSのリンクは開かず、パスワードや認証コードを入力しないでください。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "漏えい251,172件。会員情報（氏名・生年月日・電話番号・性別・メールアドレス・パスワード）、決済手段（口座情報、ポイント残高、地域振興券ポイント残高）、取引履歴（取引日時・店舗名・取引金額）、加盟店情報（店舗名・電話番号）",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://paydon.jp/2026/11/20/newsrelease20261120",
    "name": "Payどん公式発表（2026年11月20日）",
    "checkedAt": "2026-11-23"
   }
  ],
  "translations": {
   "ja": {
    "summary": "鹿児島の決済アプリ『Payどん』は2026年11月20日、決済を委託しているインフキュリオンの『Wallet Station』への不正アクセスで、利用者の個人情報251,172件が漏れたと発表しました。パスワードも対象に含まれます。サービスは11月20日朝から全て停止していて、再開時期は未定です。銀行に届け出た携帯電話番号へのSMS認証があるため、漏れた情報だけではすぐに取引はできないとしています。",
    "action": "パスワード自体が漏えいの対象です。Payどんと同じパスワードを他のサービスで使っている人は、そのサービスのパスワードを変更してください。Payどん自体のパスワードは、サービスが再開してから変更してください。Payどんや銀行を名乗るメール・SMSのリンクは開かず、パスワードや認証コードを入力しないでください。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "id": "986870b3b668d60c326b6cd1ebd113d5dbf578a11c1a6032677404bfcdb6c7bf",
  "eventId": "manual:https://tower.jp/",
  "title": "タワーレコード オンライン：不正アクセスで約1,310万件の個人情報流出を確認、サイト停止中",
  "organization": "タワーレコード",
  "organizationReading": "たわーれこーど",
  "occurredAt": "2026-11-19",
  "publishedAt": "2026-11-21",
  "updatedAt": "2026-12-11",
  "sourceUpdatedAt": "2026-12-11",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "cve": null,
  "summary": "タワーレコードは2026年11月21日、通販サイト『タワーレコード オンライン』への不正アクセスで、タワーレコードメンバーズ登録者の個人情報が流出したと発表しました。対象件数は11月30日の更新で約1,100万件から約1,310万件に訂正され、退会後3年以内の人に加え、データ消去処理が正常に行われなかった退会後3年を過ぎた一部の人も対象に含まれます。パスワードは、そのままでは読めない形に変換された値（ハッシュ値）で漏れています。会員情報にはポイントカード番号が含まれていた可能性があり、クレジットカードの名義人名2,906件の流出も判明しました（カード会社名・カード番号・有効期限・セキュリティコードは含まれていません）。11月30日時点で二次被害は確認されておらず、サイトは停止中で再開時期は未定です（12月11日更新）。",
  "action": "タワーレコードメンバーズのパスワード（変換された値）が対象に含まれます。タワレコと同じパスワードを他のサービスで使っている人は、そのサービスのパスワードを変更してください。タワレコ自体のパスワードは、サイトが再開してから変更してください。タワレコを名乗るメールや連絡のリンク・添付ファイルは開かないでください。本件に関する問い合わせは特設ダイヤル（0120-258-852、9時30分〜18時30分・年中無休）で受け付けています。",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "cvss": null,
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください",
  "state": "注意",
  "attackType": "個人情報漏えい",
  "damage": "約1,310万件（2026年11月30日に約1,100万件から訂正）。ログイン情報（メールアドレス・会員ID・パスワードのハッシュ値）、会員情報（氏名・フリガナ・ニックネーム・生年月日・性別・郵便番号、ポイントカード番号は流出の可能性）、配送先情報（住所・宛名・電話番号）、クレジットカード情報は名義人名のみ2,906件（カード会社名・カード番号・有効期限・セキュリティコードは含まれていない）。11月21日公表時の内訳は、ログイン情報10,214,652件、会員情報2,784,514件、配送先情報776,953件。対象には退会後3年以内の人に加え、データ消去処理が正常に行われなかった退会後3年を過ぎた一部の人も含まれる",
  "responseStatus": "公式情報の対処案内を確認",
  "confirmation": "公式一次情報を確認（2026年12月14日に公式ページで直接確認、12月11日更新まで反映）。一般向け選定条件を満たす記事",
  "sources": [
   {
    "url": "https://tower.jp/",
    "name": "タワーレコード公式「「タワーレコード オンライン」への不正アクセスおよび個人情報流出に関するお詫びとお知らせ」（2026年11月21日公開、12月11日更新）。2026年12月14日時点でシステムメンテナンス中のためトップページに本お知らせが直接表示されており、固有の個別ページURLは確認できなかった。投入時にトップページの表示を再確認すること",
    "checkedAt": "2026-12-14"
   }
  ],
  "translations": {
   "ja": {
    "summary": "タワーレコードは2026年11月21日、通販サイト『タワーレコード オンライン』への不正アクセスで、タワーレコードメンバーズ登録者の個人情報が流出したと発表しました。対象件数は11月30日の更新で約1,100万件から約1,310万件に訂正され、退会後3年以内の人に加え、データ消去処理が正常に行われなかった退会後3年を過ぎた一部の人も対象に含まれます。パスワードは、そのままでは読めない形に変換された値（ハッシュ値）で漏れています。会員情報にはポイントカード番号が含まれていた可能性があり、クレジットカードの名義人名2,906件の流出も判明しました（カード会社名・カード番号・有効期限・セキュリティコードは含まれていません）。11月30日時点で二次被害は確認されておらず、サイトは停止中で再開時期は未定です（12月11日更新）。",
    "action": "タワーレコードメンバーズのパスワード（変換された値）が対象に含まれます。タワレコと同じパスワードを他のサービスで使っている人は、そのサービスのパスワードを変更してください。タワレコ自体のパスワードは、サイトが再開してから変更してください。タワレコを名乗るメールや連絡のリンク・添付ファイルは開かないでください。本件に関する問い合わせは特設ダイヤル（0120-258-852、9時30分〜18時30分・年中無休）で受け付けています。"
   },
   "en": {}
  },
  "translationStatus": {
   "ja": {
    "summary": "original",
    "action": "original"
   },
   "en": {
    "summary": "pending",
    "action": "pending"
   }
  }
 },
 {
  "action": "モンベルと同じログインID・パスワードを他のサービスでも使っている人は、そのサービスのパスワードを速やかに変更してください（モンベルのサイト自体は停止中のため、再開後にモンベル側も変更してください）。登録メールアドレス宛てに「iCloudの容量不足」を装う不審なメールが確認されています。モンベルからメールや電話でカード番号やパスワードを尋ねることはありません。個別連絡は専用メールアドレス（security-support@montbell.com）からで、本文にURLは記載されません。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認（2026年12月14日に公式ページで直接確認、12月11日更新・第2報まで反映）。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象件数約439万件（重複を含む）、対象人数約312万人（2026年12月11日第2報）。個人情報の対象：2015年10月1日午前0時〜2026年12月3日午前8時1分のモンベルクラブ会員およびサイト申込・手続き者（ふるさと納税含む、情報削除依頼者は除く）。項目：氏名・住所（ふるさと納税利用者は住民票上の住所を含む）・電話番号・性別・生年月日・メールアドレス・お客さま番号・ログインID・暗号化（ハッシュ化）されたログインパスワード・保有ポイント数。カード情報の対象：2026年12月7日午前7時17分時点で支払い方法としてカード情報を登録（保存）していた人で、カード番号の一部（上2桁と下3桁または4桁）と有効期限。全桁とセキュリティコードは保持していない。不正取得は12月3日午前8時1分と12月7日午前7時17分の2回。侵入経路はファイルをアップロードする機能の脆弱性",
  "eventId": "manual:https://www.montbell.jp/",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "f0f98b9fe6f88ccfbd6cdc7b211424ef9f0e01c016d9dc010f209c6eea41c422",
  "occurredAt": "2026-12-03",
  "organization": "モンベル",
  "organizationReading": "もんべる",
  "publishedAt": "2026-12-08",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": "2026-12-11",
  "sources": [
   {
    "url": "https://www.montbell.jp/",
    "name": "モンベル公式「モンベル・ウェブサイトへの不正アクセスに伴う個人情報漏えいに関するお詫びとお知らせ」（2026年12月8日掲載、12月11日更新・第2報）。2026年12月14日時点でトップページ自体が本お知らせを表示しており、分離した個別ページURLは公式ページ上で確認できなかった。投入時にトップページの表示を再確認すること",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "モンベルは2026年12月8日、モンベル・ウェブサイト（montbell.jp）への不正アクセスにより、顧客の個人情報が漏えいしたと発表しました。12月11日の第2報で、侵入経路はファイルをアップロードする機能の脆弱性を突いた攻撃だったこと、不正取得が12月3日午前8時1分と12月7日午前7時17分の2回あったことが分かりました。対象は約439万件（重複を含む）で、対象人数は約312万人とされています。対象者は、2015年10月1日から2026年12月3日午前8時1分までにモンベルクラブ会員だった人と、同サイトで申し込み・手続き（ふるさと納税を含む）をした人（情報削除依頼済みの人を除く）です。暗号化（ハッシュ化）されたログインパスワードや、支払い方法として登録されていたクレジットカード番号の一部も含まれます。ウェブサイトはサービスを停止しており、再開時期は未定です。",
  "title": "モンベル：ウェブサイトへの不正アクセスで個人情報約439万件・約312万人分が漏えい",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "モンベルと同じログインID・パスワードを他のサービスでも使っている人は、そのサービスのパスワードを速やかに変更してください（モンベルのサイト自体は停止中のため、再開後にモンベル側も変更してください）。登録メールアドレス宛てに「iCloudの容量不足」を装う不審なメールが確認されています。モンベルからメールや電話でカード番号やパスワードを尋ねることはありません。個別連絡は専用メールアドレス（security-support@montbell.com）からで、本文にURLは記載されません。",
    "summary": "モンベルは2026年12月8日、モンベル・ウェブサイト（montbell.jp）への不正アクセスにより、顧客の個人情報が漏えいしたと発表しました。12月11日の第2報で、侵入経路はファイルをアップロードする機能の脆弱性を突いた攻撃だったこと、不正取得が12月3日午前8時1分と12月7日午前7時17分の2回あったことが分かりました。対象は約439万件（重複を含む）で、対象人数は約312万人とされています。対象者は、2015年10月1日から2026年12月3日午前8時1分までにモンベルクラブ会員だった人と、同サイトで申し込み・手続き（ふるさと納税を含む）をした人（情報削除依頼済みの人を除く）です。暗号化（ハッシュ化）されたログインパスワードや、支払い方法として登録されていたクレジットカード番号の一部も含まれます。ウェブサイトはサービスを停止しており、再開時期は未定です。"
   }
  },
  "updatedAt": "2026-12-11",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードは漏えいの対象外ですが、学研はサービス再開後のパスワード変更を推奨しています。再開したサービスでは、Gakken IDのパスワードを変更してください。個別サービスの再開状況は運営各社の公式サイトで確認してください。学研を名乗るメールやSMSのリンクは開かず、公式サイトや公式アプリから確認してください。お子さんの情報を登録している場合は、学研や学校などを名乗る連絡にも注意してください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認（2026年12月14日に第2報の公式ページで直接確認）。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "最大約262万件（2,625,279件）。項目：Gakken ID・氏名・生年月日・性別・住所・電話番号・メールアドレスなど（子ども含む、利用サービスにより項目は異なる）。パスワード・クレジットカード情報・要配慮個人情報・マイナンバーや免許証の情報は対象外。漏えいの詳細と影響範囲は調査中（2026年12月11日第2報時点）",
  "eventId": "manual:https://www.gakken.co.jp/ja/news/20269370289940480.html",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "1c2904d6edddc2855d4636dd59aa7d2dbdc4f4f2cd0e41ff8eb8290758eb5d93",
  "occurredAt": null,
  "organization": "学研（Gakken ID）",
  "organizationReading": "がっけん",
  "publishedAt": "2026-12-10",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": "2026-12-11",
  "sources": [
   {
    "url": "https://www.gakken.co.jp/ja/news/20269370289940480.html",
    "name": "学研ホールディングス公式「Gakken IDへの不正アクセスおよび関連サービスの停止に関するお知らせとお詫び（第1報）」（2026年12月10日）",
    "checkedAt": "2026-12-13"
   },
   {
    "url": "https://www.gakken.co.jp/ja/news/20269370289940485.html",
    "name": "学研ホールディングス公式「Gakken IDへの不正アクセスを受けた関連サービスの再開について（第2報）」（2026年12月11日）",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "学研は2026年12月10日、共通ID「Gakken ID」の利用者情報が漏えいした可能性があると発表しました（第1報）。対象は最大約262万件で、子どもの情報も含まれます。Gakken ID・氏名・生年月日・性別・住所・電話番号・メールアドレスなどが対象で、パスワードとクレジットカード情報は対象外とされています。12月11日の第2報では、安全性の確保が確認されたサイトから順次サービスを再開していること、12月11日17時時点で二次被害は確認されていないこと、漏えいした個人情報の詳細と影響範囲は引き続き調査中であることが案内されています。",
  "title": "学研「Gakken ID」：個人情報最大約262万件が漏えいした可能性",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードは漏えいの対象外ですが、学研はサービス再開後のパスワード変更を推奨しています。再開したサービスでは、Gakken IDのパスワードを変更してください。個別サービスの再開状況は運営各社の公式サイトで確認してください。学研を名乗るメールやSMSのリンクは開かず、公式サイトや公式アプリから確認してください。お子さんの情報を登録している場合は、学研や学校などを名乗る連絡にも注意してください。",
    "summary": "学研は2026年12月10日、共通ID「Gakken ID」の利用者情報が漏えいした可能性があると発表しました（第1報）。対象は最大約262万件で、子どもの情報も含まれます。Gakken ID・氏名・生年月日・性別・住所・電話番号・メールアドレスなどが対象で、パスワードとクレジットカード情報は対象外とされています。12月11日の第2報では、安全性の確保が確認されたサイトから順次サービスを再開していること、12月11日17時時点で二次被害は確認されていないこと、漏えいした個人情報の詳細と影響範囲は引き続き調査中であることが案内されています。"
   }
  },
  "updatedAt": "2026-12-11",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワード・暗証番号の漏えいは確認されていません。楽天証券はパスキーの設定を案内しています。2,000円の支払い方法は決まり次第、対象者に個別に案内されます。「受け取り手続き」をうたってURLを開かせたり口座番号やパスワードを入力させたりするメール・SMS・電話には応じず、公式窓口（0120-862-274）で確認してください。楽天証券から送るメールにはURLが記載されていません。口座の取引履歴に覚えのないものがないかも確認してください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "個人情報の漏えい約441万件（氏名・カナ氏名・生年月日・住所・電話番号・性別・国籍・FAX番号・入金先口座情報など）。うち商品別資産情報約168万件、申告年収情報約1.4万件、申告資産情報約271万件。部店・お客様コードとログインIDに限った漏えいは約1,198万口座。パスワード・暗証番号を含む取引に必要な情報の漏えいは未確認。退会者・口座未開設の申込者の情報も含む",
  "eventId": "manual:https://www.rakuten-sec.co.jp/web/info/info20261211-05.html",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "c43469656375a86d11b5bd0a75c8484b7e6601ee27a04d8e78ec1a501569ab6f",
  "occurredAt": null,
  "organization": "楽天証券",
  "organizationReading": "らくてんしょうけん",
  "publishedAt": "2026-11-17",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-13",
    "name": "楽天証券公式「お客様情報漏えいに関する取り組み進捗およびお客様への対応について（第4報）」（2026年12月11日）",
    "url": "https://www.rakuten-sec.co.jp/web/info/info20261211-05.html"
   }
  ],
  "state": "注意",
  "summary": "楽天証券は2026年11月17日に顧客情報漏えいの可能性を発表し、同年11月24日の第2報で、氏名・住所・電話番号などの個人情報の漏えいが約441万件であることを確認したと公表しました（口座を持つ顧客約322万口座分と、口座未開設の申込者約119万件分。重複の可能性あり）。部店・お客様コードとログインIDに限った漏えいは約1,198万口座です。12月11日の第4報では、個人情報に加えて商品別資産情報・申告年収情報・申告資産情報のうち1つ以上が漏えいした顧客（約271万件）に、お詫びとして1人あたり2,000円の現金相当を支払うと発表しました。パスワード・暗証番号の漏えいと、本件に起因する不正取引は確認されていません。",
  "title": "楽天証券：顧客情報約441万件の漏えいを確認、資産情報が漏れた約271万件に1人2,000円相当のお詫び",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワード・暗証番号の漏えいは確認されていません。楽天証券はパスキーの設定を案内しています。2,000円の支払い方法は決まり次第、対象者に個別に案内されます。「受け取り手続き」をうたってURLを開かせたり口座番号やパスワードを入力させたりするメール・SMS・電話には応じず、公式窓口（0120-862-274）で確認してください。楽天証券から送るメールにはURLが記載されていません。口座の取引履歴に覚えのないものがないかも確認してください。",
    "summary": "楽天証券は2026年11月17日に顧客情報漏えいの可能性を発表し、同年11月24日の第2報で、氏名・住所・電話番号などの個人情報の漏えいが約441万件であることを確認したと公表しました（口座を持つ顧客約322万口座分と、口座未開設の申込者約119万件分。重複の可能性あり）。部店・お客様コードとログインIDに限った漏えいは約1,198万口座です。12月11日の第4報では、個人情報に加えて商品別資産情報・申告年収情報・申告資産情報のうち1つ以上が漏えいした顧客（約271万件）に、お詫びとして1人あたり2,000円の現金相当を支払うと発表しました。パスワード・暗証番号の漏えいと、本件に起因する不正取引は確認されていません。"
   }
  },
  "updatedAt": "2026-12-11",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードの流出はないため、パスワード変更は必須ではありません。西松屋は会員へ順次メールで個別に連絡するとしています。登録したメールアドレス（迷惑メールフォルダを含む）を確認してください。西松屋を名乗るメールでも、リンクや添付ファイルは開かず、パスワードやカード情報を入力しないでください。心当たりの確認は公式窓口（0120-7-24028）や公式サイトのフォームから行ってください。退会済みの人も対象に含まれるため、現在アプリを使っていないことだけでは対象外とは言えません。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認（2026年12月14日に公式発表ページで直接確認）。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "最大約214万件（上限値。退会者を含む全会員の一部）。項目：アプリ会員番号・メールアドレス・ニックネーム・郵便番号・出産予定月・子どもの性別と生年月（最大5人）・会員ランク・保有クローバー（ポイント）・システム上の識別ID。氏名・住所・電話番号・クレジットカード情報は当該システムに保有なし。ログイン用パスワードの流出なし",
  "eventId": "manual:https://www.24028-net.jp/topics_detail.html?info_id=5830",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "720042cf474bc934d9b7a0abc8757f892d2bc2624f51229c270cbc48265e63cb",
  "occurredAt": "2026-12-07",
  "organization": "西松屋チェーン",
  "organizationReading": "にしまつやちぇーん",
  "publishedAt": "2026-12-11",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": "2026-12-11",
  "sources": [
   {
    "url": "https://www.24028-net.jp/topics_detail.html?info_id=5830",
    "name": "西松屋公式オンラインストア「「西松屋アプリ」システムへの不正アクセスによる会員情報流出に関するお詫びとお知らせ」（2026年12月11日）",
    "checkedAt": "2026-12-14"
   },
   {
    "url": "https://www.nikkei.com/article/DGXZQOUF119QX0R11C26A2000000/",
    "name": "日本経済新聞「西松屋、会員情報214万件漏洩か」（2026年12月11日）",
    "checkedAt": "2026-12-13"
   }
  ],
  "state": "注意",
  "summary": "西松屋チェーンは2026年12月11日、「西松屋アプリ」のシステムへの不正アクセス（12月7日〜8日）により、西松屋アプリと公式オンラインストアの会員情報の一部（退会者を含む）が外部に流出したと発表しました。規模は最大約214万件です。出産予定月や子どもの性別・生年月も対象に含まれます。氏名・住所・電話番号・クレジットカード情報は当該システムに保有しておらず、ログイン用パスワードの流出もないと確認されています。情報の不正利用は確認されていません。アプリは12月8日から停止中で再開時期は未定、公式オンラインストアは12月10日に通常営業を再開しています。",
  "title": "西松屋：アプリと公式オンラインストアの会員情報最大約214万件が流出",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードの流出はないため、パスワード変更は必須ではありません。西松屋は会員へ順次メールで個別に連絡するとしています。登録したメールアドレス（迷惑メールフォルダを含む）を確認してください。西松屋を名乗るメールでも、リンクや添付ファイルは開かず、パスワードやカード情報を入力しないでください。心当たりの確認は公式窓口（0120-7-24028）や公式サイトのフォームから行ってください。退会済みの人も対象に含まれるため、現在アプリを使っていないことだけでは対象外とは言えません。",
    "summary": "西松屋チェーンは2026年12月11日、「西松屋アプリ」のシステムへの不正アクセス（12月7日〜8日）により、西松屋アプリと公式オンラインストアの会員情報の一部（退会者を含む）が外部に流出したと発表しました。規模は最大約214万件です。出産予定月や子どもの性別・生年月も対象に含まれます。氏名・住所・電話番号・クレジットカード情報は当該システムに保有しておらず、ログイン用パスワードの流出もないと確認されています。情報の不正利用は確認されていません。アプリは12月8日から停止中で再開時期は未定、公式オンラインストアは12月10日に通常営業を再開しています。"
   }
  },
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードとクレジットカード番号は対象外です。イベントへの登録やチケット購入でeventos利用企業のサービスを使った覚えがある人は、その企業からの連絡を確認してください。eventosや利用企業を名乗る不審なメール・SMS・電話のリンクは開かず、企業の公式サイトから確認してください。対象かどうか分からない場合は、登録したイベントの主催企業へ公式窓口から問い合わせてください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "約198万件（現時点で確認できた件数）。利用企業担当者：氏名・メールアドレス・電話番号など。会員：氏名・メールアドレス・電話番号・住所・生年月日・性別・勤務先/部署/役職・会員ID/ログインID・チケット購入/決済履歴・アンケート回答・利用企業独自の登録項目など（項目は企業・イベントにより異なる）。クレジットカード番号とパスワードは含まれていないことを確認",
  "eventId": "manual:https://eventos.tokyo/ibehaku/news/20261211-incident/",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "1355fc1e7eaa7813903a05723ed25c314da42693f0021f9a9ad161c741ecb9d7",
  "occurredAt": "2026-12-08",
  "organization": "bravesoft（eventos）",
  "organizationReading": "ぶれいぶそふと",
  "publishedAt": "2026-12-11",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-13",
    "name": "bravesoft公式「当社サービス『eventos』への不正アクセスによる個人情報の漏えいについて（お詫び）」（2026年12月11日）",
    "url": "https://eventos.tokyo/ibehaku/news/20261211-incident/"
   }
  ],
  "state": "注意",
  "summary": "bravesoftは2026年12月11日、イベント運営サービス「eventos」の管理画面に第三者が不正にログインし、利用企業の担当者情報と、利用企業74社（現時点で確認できた社数）のイベントに登録された会員の個人情報が外部に流出したおそれがあると発表しました。件数は約198万件（現時点で確認できた件数）です。クレジットカード番号とパスワードは、流出したおそれのある情報に含まれていないことが確認されています。情報の不正利用は確認されていません。一部の利用企業（東京ディズニーリゾート関連など）も個別に影響を公表しています。",
  "title": "bravesoft「eventos」：管理画面への不正ログインで利用企業74社の会員情報約198万件が流出のおそれ",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードとクレジットカード番号は対象外です。イベントへの登録やチケット購入でeventos利用企業のサービスを使った覚えがある人は、その企業からの連絡を確認してください。eventosや利用企業を名乗る不審なメール・SMS・電話のリンクは開かず、企業の公式サイトから確認してください。対象かどうか分からない場合は、登録したイベントの主催企業へ公式窓口から問い合わせてください。",
    "summary": "bravesoftは2026年12月11日、イベント運営サービス「eventos」の管理画面に第三者が不正にログインし、利用企業の担当者情報と、利用企業74社（現時点で確認できた社数）のイベントに登録された会員の個人情報が外部に流出したおそれがあると発表しました。件数は約198万件（現時点で確認できた件数）です。クレジットカード番号とパスワードは、流出したおそれのある情報に含まれていないことが確認されています。情報の不正利用は確認されていません。一部の利用企業（東京ディズニーリゾート関連など）も個別に影響を公表しています。"
   }
  },
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "2026年11月26日〜12月8日にニッセンオンラインへログインした覚えがある人は、カードの利用明細に覚えのない請求がないか確認してください。対象の人には順次メールで個別に連絡が来る予定です。12月7日〜8日に届いた「質問が届きました」「回答が来ました」という不審な通知は、開いただけでウイルスにかかるものではないため、そのまま削除してください。パスワードは対象外ですが、同じパスワードを他でも使っている場合は変更を検討してください。ニッセンを名乗るメールやSMSのリンクは開かず、公式サイトから確認してください。ニッセンからメールでパスワードやカード情報を尋ねることはありません。問い合わせはお客様サービスセンター（0120-919-132、午前9時〜午後9時）へ。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認（2026年12月14日に公式発表ページで直接確認。ページに発表日の表示がないため、発表日2026年12月9日は報道で裏付け）。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "対象：2026年11月26日〜12月8日にログインして閲覧した人の一部。件数は調査中。項目：マイページに表示される会員情報（氏名・住所・電話番号・生年月日・メールアドレス、クレジットカード情報の一部＝上6桁・下2桁・有効期限・名義。決済は不可と会社説明）、訪問者ID（このIDでログインはできないと会社説明）、スマートフォンアプリ利用時の一部認証トークン（判明した該当トークンは無効化済み）。パスワードは対象外。別途、12月7日〜8日にQ&A自動通知の悪用で不審なメール・プッシュ通知が配信された（開封だけでウイルス感染はしないと案内）",
  "eventId": "manual:https://www.nissen.co.jp/oshirase/261208/",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "1fad72fd4372cc28bce6e693ba4fa877a909f3a04a49fb34d7226df0e2890687",
  "occurredAt": null,
  "organization": "ニッセン",
  "organizationReading": "にっせん",
  "publishedAt": "2026-12-09",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": "2026-12-09",
  "sources": [
   {
    "url": "https://www.nissen.co.jp/oshirase/261208/",
    "name": "ニッセン公式「弊社サイトへの不正アクセスによる情報漏えいおよび不審なメール・通知配信に関するお詫びとお知らせ（第一報）」",
    "checkedAt": "2026-12-14"
   }
  ],
  "state": "注意",
  "summary": "ニッセンは2026年12月9日、「ニッセンオンライン」への不正アクセスにより、2026年11月26日〜12月8日にログインして閲覧した人の一部の情報が漏えいした可能性があると発表しました（第一報）。件数は調査中です。氏名・住所・電話番号・生年月日・メールアドレスに加え、クレジットカード情報の一部（上6桁・下2桁・有効期限・名義）、訪問者ID、スマートフォンアプリ利用時の一部認証トークンが対象で、会社はカード情報の一部では決済はできないと説明し、該当する認証トークンは無効化済みとしています。パスワードは対象外です。あわせて12月7日〜8日に、商品の質問と回答（Q&A）の自動通知が悪用され、不審なメールやアプリ通知が配信されましたが、開封しただけでウイルスに感染するものではないと案内されています。",
  "title": "ニッセン「ニッセンオンライン」：ログインして閲覧した人の情報とカード情報の一部が漏えいした可能性",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "2026年11月26日〜12月8日にニッセンオンラインへログインした覚えがある人は、カードの利用明細に覚えのない請求がないか確認してください。対象の人には順次メールで個別に連絡が来る予定です。12月7日〜8日に届いた「質問が届きました」「回答が来ました」という不審な通知は、開いただけでウイルスにかかるものではないため、そのまま削除してください。パスワードは対象外ですが、同じパスワードを他でも使っている場合は変更を検討してください。ニッセンを名乗るメールやSMSのリンクは開かず、公式サイトから確認してください。ニッセンからメールでパスワードやカード情報を尋ねることはありません。問い合わせはお客様サービスセンター（0120-919-132、午前9時〜午後9時）へ。",
    "summary": "ニッセンは2026年12月9日、「ニッセンオンライン」への不正アクセスにより、2026年11月26日〜12月8日にログインして閲覧した人の一部の情報が漏えいした可能性があると発表しました（第一報）。件数は調査中です。氏名・住所・電話番号・生年月日・メールアドレスに加え、クレジットカード情報の一部（上6桁・下2桁・有効期限・名義）、訪問者ID、スマートフォンアプリ利用時の一部認証トークンが対象で、会社はカード情報の一部では決済はできないと説明し、該当する認証トークンは無効化済みとしています。パスワードは対象外です。あわせて12月7日〜8日に、商品の質問と回答（Q&A）の自動通知が悪用され、不審なメールやアプリ通知が配信されましたが、開封しただけでウイルスに感染するものではないと案内されています。"
   }
  },
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "2026年9月14日以降にインターネットで本人申告・本人開示を申し込んだ人は、個人信用情報センターや関係先を装ったフィッシングメール・SMS・電話・郵便物に注意してください。対象のお客さまにはメール・書面等で通知する予定とされており、対象かどうかは問い合わせでも確認できます。本人申告を急ぐ場合は郵送での申し込みが可能です（本人開示の郵送は現在、相続に伴うもののみ）。問い合わせは全国銀行個人信用情報センター（0120-540-558、携帯電話等からは03-3214-5020、月曜日〜金曜日午前9時〜午後5時、祝日と12月31日〜1月3日を除く）へ。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認（2026年12月14日に公式発表ページで直接確認。12月11日以降の続報は公式サイトで確認できなかった）。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "延べ約12万4千人分（2026年9月14日以降のインターネット申込者）。本人申告約11万2千人、本人開示約1万2千人。項目：氏名・住所・生年月日・電話番号・メールアドレス、入力した人は勤務先名・勤務先電話番号。本人開示のうち約8千人は登録情報開示報告書（借り入れ情報等）、旧姓・旧住所での開示を併せて申し込んだ人は本人確認書類の画像（人数は確認中）も対象。公式発表では個人情報の一部が外部へ流出した可能性があることを確認し、詳細は調査中とされている。悪用の有無は公式発表では明言されておらず、12月11日の記者会見では、持ち出し・悪用のケースは現時点で確認されていないと報じられている",
  "eventId": "manual:https://www.zenginkyo.or.jp/news/2026/n121001/",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "2448434c965db30d533805f22719f078b2dc7cd7f605e9780c9cf146843116be",
  "occurredAt": "2026-12-09",
  "organization": "全国銀行協会（全国銀行個人信用情報センター）",
  "organizationReading": "ぜんこくぎんこうきょうかい",
  "publishedAt": "2026-12-10",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": "2026-12-10",
  "sources": [
   {
    "url": "https://www.zenginkyo.or.jp/news/2026/n121001/",
    "name": "全国銀行協会公式「全国銀行個人信用情報センターのインターネット本人申告・本人開示システムに対する不正アクセス発生による個人情報流出の可能性について」（2026年12月10日）",
    "checkedAt": "2026-12-14"
   },
   {
    "url": "https://www.sankei.com/article/20261211-AKK5YKHYH5NBJM7WEDO6ORBKOA/",
    "name": "産経ニュース「全国銀行協会、12万件の個人情報流出を謝罪」（2026年12月11日記者会見の報道）",
    "checkedAt": "2026-12-13"
   }
  ],
  "state": "注意",
  "summary": "全国銀行協会は2026年12月10日、全国銀行個人信用情報センターのインターネット本人申告・本人開示システムが不正アクセスを受け、約12万4千人分の個人情報が外部へ流出した可能性があると発表しました。対象は2026年9月14日以降にインターネットで本人申告を申し込んだ約11万2千人と、本人開示を申し込んだ約1万2千人で、本人開示のうち約8千人分は借り入れ情報などを記した登録情報開示報告書も対象です。公式発表では詳細は調査中とされ、12月11日の記者会見では、情報が外部に持ち出されたり悪用されたりしたケースは現時点で確認されていないと報じられています。インターネットでの受付は休止中で、再開時期は未定です。対象のお客さまにはメール・書面等で通知する予定とされています。",
  "title": "全国銀行協会（個人信用情報センター）：本人申告・本人開示システムへの不正アクセスで約12.4万人分が流出した可能性",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "2026年9月14日以降にインターネットで本人申告・本人開示を申し込んだ人は、個人信用情報センターや関係先を装ったフィッシングメール・SMS・電話・郵便物に注意してください。対象のお客さまにはメール・書面等で通知する予定とされており、対象かどうかは問い合わせでも確認できます。本人申告を急ぐ場合は郵送での申し込みが可能です（本人開示の郵送は現在、相続に伴うもののみ）。問い合わせは全国銀行個人信用情報センター（0120-540-558、携帯電話等からは03-3214-5020、月曜日〜金曜日午前9時〜午後5時、祝日と12月31日〜1月3日を除く）へ。",
    "summary": "全国銀行協会は2026年12月10日、全国銀行個人信用情報センターのインターネット本人申告・本人開示システムが不正アクセスを受け、約12万4千人分の個人情報が外部へ流出した可能性があると発表しました。対象は2026年9月14日以降にインターネットで本人申告を申し込んだ約11万2千人と、本人開示を申し込んだ約1万2千人で、本人開示のうち約8千人分は借り入れ情報などを記した登録情報開示報告書も対象です。公式発表では詳細は調査中とされ、12月11日の記者会見では、情報が外部に持ち出されたり悪用されたりしたケースは現時点で確認されていないと報じられています。インターネットでの受付は休止中で、再開時期は未定です。対象のお客さまにはメール・書面等で通知する予定とされています。"
   }
  },
  "updatedAt": "2026-12-11",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 },
 {
  "action": "パスワードとクレジットカード情報は対象外です。AOKIやORIHICAを名乗る不審なメール・SMS・電話に注意し、リンクを開いたり個人情報を入力したりしないでください。確認は公式オンラインショップのお知らせから行ってください。",
  "attackType": "個人情報漏えい",
  "confirmation": "公式一次情報を確認。一般向け選定条件を満たす記事",
  "cve": null,
  "cvss": null,
  "damage": "件数は調査中。項目：会員ID・メールアドレス・氏名（カナ含む）・郵便番号・電話番号・住所・IPアドレス。クレジットカード情報とパスワードは含まれていないことを確認。外部への持ち出しの事実・痕跡は現時点で未確認",
  "eventId": "manual:https://www.release.tdnet.info/inbs/140120261202590494.pdf",
  "firstSeenAt": "2026-12-14T03:00:00.000Z",
  "id": "eb518c38f379fbc82128c0455ea124a148780965ec772a5483edccc3934182f1",
  "occurredAt": null,
  "organization": "AOKI（AOKI・ORIHICA公式オンラインショップ）",
  "organizationReading": "あおき",
  "publishedAt": "2026-12-02",
  "responseStatus": "公式情報の対処案内を確認",
  "severity": "未評価",
  "severityReason": "一般向けの関連性と重大度は別です。CVSSや被害規模は未評価",
  "sourceUpdatedAt": null,
  "sources": [
   {
    "checkedAt": "2026-12-13",
    "name": "AOKIホールディングス適時開示「業務委託企業への不正アクセスによる個人情報漏えいの可能性に関するお知らせ」（2026年12月2日）",
    "url": "https://www.release.tdnet.info/inbs/140120261202590494.pdf"
   }
  ],
  "state": "注意",
  "summary": "AOKIホールディングスは2026年12月2日、AOKIとORIHICAの公式オンラインショップで導入している外部システム（再委託先アクル提供）への不正アクセスにより、顧客の個人情報の一部が外部に漏えいした可能性があると発表しました。現時点で顧客情報が外部に持ち出された事実や痕跡は確認されていませんが、漏えいを完全に否定できないため調査が続いています。対象の総件数は調査中です。クレジットカード情報とパスワードは含まれていないことが確認されています。",
  "title": "AOKI・ORIHICA公式オンラインショップ：委託先システムへの不正アクセスで個人情報が漏えいした可能性",
  "translationStatus": {
   "en": {
    "action": "pending",
    "summary": "pending"
   },
   "ja": {
    "action": "original",
    "summary": "original"
   }
  },
  "translations": {
   "en": {},
   "ja": {
    "action": "パスワードとクレジットカード情報は対象外です。AOKIやORIHICAを名乗る不審なメール・SMS・電話に注意し、リンクを開いたり個人情報を入力したりしないでください。確認は公式オンラインショップのお知らせから行ってください。",
    "summary": "AOKIホールディングスは2026年12月2日、AOKIとORIHICAの公式オンラインショップで導入している外部システム（再委託先アクル提供）への不正アクセスにより、顧客の個人情報の一部が外部に漏えいした可能性があると発表しました。現時点で顧客情報が外部に持ち出された事実や痕跡は確認されていませんが、漏えいを完全に否定できないため調査が続いています。対象の総件数は調査中です。クレジットカード情報とパスワードは含まれていないことが確認されています。"
   }
  },
  "updatedAt": "2026-12-14T03:00:00.000Z",
  "urgency": 2,
  "urgencyReason": "一般利用者の関連性を3条件のうち2条件以上で確認。公式の対処案内を確認してください"
 }
];
