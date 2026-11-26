/* 건물 마감재 도감 — 서비스 워커 (웹만들기.cjs 가 판 목록을 넣어 sw.js 로 굽는다)
 * 캐시는 전부 'magam-dogam-' 머리. 같은 주소(mukko221.github.io) 안 다른 사이트 캐시는 안 건드림.
 *   magam-dogam-files-v1 : 내용 해시별 저장 (열쇠 = ./경로?v=해시) — 기본 파일 + 큰 사진
 *   magam-dogam-fonts-v1 : Google Fonts (css = 저장본 먼저 + 뒤에서 새로 고침 · 글꼴 파일 = 저장본 먼저) */
'use strict';
const M = {"version":"6965055d95","core":{"photos/t/bond-english.webp":"0b2137623d477632","photos/t/bond-flemish.webp":"56afdf6396d859cd","photos/t/bond-stretcher.webp":"73398114ed499a0d","photos/t/ext-al-sheet.webp":"ac062d5c02d296d7","photos/t/ext-basalt-2.webp":"3d86b2a1c6d899cc","photos/t/ext-basalt.webp":"f6e3332fd7386849","photos/t/ext-brick-tile.webp":"4a5334d11291c267","photos/t/ext-cement-brick.webp":"5ab2461f1b696e87","photos/t/ext-ceramic-siding.webp":"4fe51a47f500e5bc","photos/t/ext-china-granite.webp":"8b0f8ade65904120","photos/t/ext-color-brick.webp":"6af73cdfdda28a58","photos/t/ext-concrete-block-2.webp":"a7835c6ee5363670","photos/t/ext-concrete-block.webp":"83cad61c35442726","photos/t/ext-corten.webp":"f1f5aea4c3f8ecdc","photos/t/ext-culture-stone.webp":"0fcd25e332973d03","photos/t/ext-dryvit-2.webp":"cb0c533484b2d91a","photos/t/ext-dryvit.webp":"ce70183007831801","photos/t/ext-exposed-concrete.webp":"0ef18a2ed15b9fdc","photos/t/ext-exterior-tile.webp":"4bd3339214261ef1","photos/t/ext-fiber-cement.webp":"d13897dd022c41ae","photos/t/ext-geochang.webp":"b19f54d96ac272aa","photos/t/ext-glass-2.webp":"4920d0faff80f495","photos/t/ext-glass-block.webp":"0c47d66aeeb30ce4","photos/t/ext-glass.webp":"0796cd323ad669a1","photos/t/ext-hwangdeung.webp":"f0bb4d7d31a6a4d5","photos/t/ext-limestone-2.webp":"bf2174cd2bf69da6","photos/t/ext-limestone.webp":"3e0447e023cc1a36","photos/t/ext-long-brick.webp":"4c6667e1b1048935","photos/t/ext-louver-2.webp":"52f534c9651859b1","photos/t/ext-louver.webp":"6ee86011b6768141","photos/t/ext-machon.webp":"b9fb600e2bd70603","photos/t/ext-marble.webp":"5545b3a433fe1138","photos/t/ext-old-brick-2.webp":"a1dec5a2e34ca76f","photos/t/ext-old-brick.webp":"220ff1a920e2c8b2","photos/t/ext-paint.webp":"63968168dd8f9a5f","photos/t/ext-pocheon.webp":"28a246cbd8d1ebb8","photos/t/ext-polycarb.webp":"ddde7807aa5e1bf2","photos/t/ext-railing.webp":"5f53cb7defe7b54f","photos/t/ext-red-brick.webp":"de4fc5b61d50958a","photos/t/ext-sabi.webp":"999eade2934a398c","photos/t/ext-sandstone-2.webp":"cb4c0d93cc3773d6","photos/t/ext-sandstone.webp":"c25966bfce9cb756","photos/t/ext-sandwich.webp":"ec2dcfb338e6cc01","photos/t/ext-slate-2.webp":"100f8d6ed742c293","photos/t/ext-slate.webp":"b3a1624ec47a898c","photos/t/ext-steel.webp":"03571ba67266dc0f","photos/t/ext-stucco-2.webp":"50905ef243feb15a","photos/t/ext-stucco.webp":"d56dec6465e8ba65","photos/t/ext-terracotta.webp":"8b35705e650928ed","photos/t/ext-travertine.webp":"96d57d49d948cd0d","photos/t/ext-vinyl.webp":"5813ce2c5ed5631f","photos/t/ext-wood-2.webp":"40649540500ec67c","photos/t/ext-wood.webp":"97958977aa33aeee","photos/t/ext-wpc.webp":"cc7cae93290cbf67","photos/t/ext-zinc.webp":"b709d59208bdeac2","photos/t/fin-bush.webp":"e16337b6dc2733b8","photos/t/fin-flamed.webp":"64d82662e2a51b0d","photos/t/fin-honed.webp":"354cd1776984b5fd","photos/t/fin-polish.webp":"cb5b9e4362d94010","photos/t/fin-rock.webp":"d2154515e0d0490f","photos/t/fin-sandblast.webp":"e1fda8b76d398260","photos/t/fin-split.webp":"83cad61c35442726","photos/t/int-artwall.webp":"63b5d75523e5cd65","photos/t/int-bathtile-2.webp":"03b670d414229e22","photos/t/int-bathtile.webp":"e7989314da88fc99","photos/t/int-cabinet.webp":"2c18a4ecf5ca5f99","photos/t/int-carpet.webp":"3d88fc71fdc677c4","photos/t/int-door-abs.webp":"39c4442f62d37bda","photos/t/int-door-fire.webp":"3b5bb2a9d3785407","photos/t/int-door-wood.webp":"5b2855fd24bba04c","photos/t/int-engineered.webp":"338d2cdec52b2fcd","photos/t/int-epoxy.webp":"688d448bf54639be","photos/t/int-exposed.webp":"aca867711746be61","photos/t/int-gypsum.webp":"d35e6af99326130c","photos/t/int-handrail.webp":"63042b2f75513516","photos/t/int-hapji.webp":"a346b4046b713575","photos/t/int-indirect.webp":"81924aa9e0980fd4","photos/t/int-junmun.webp":"885eb82f618f188f","photos/t/int-kangmaru.webp":"09a04219ff0b0eea","photos/t/int-laminate.webp":"50d812236453bd87","photos/t/int-marble-floor-2.webp":"b348029863e5ddc9","photos/t/int-marble-floor.webp":"ae5453ff837c3c82","photos/t/int-microcement.webp":"7bfea239f391e790","photos/t/int-molding.webp":"2f5aa6204605fa77","photos/t/int-porcelain-floor.webp":"a3524923fb32b2fb","photos/t/int-silk.webp":"7efbcc62399bc9de","photos/t/int-solid-2.webp":"e21dd0dff556c136","photos/t/int-solid.webp":"66304d31ca680799","photos/t/int-stair-stone-2.webp":"5f3fa3ed6dae8305","photos/t/int-stair-stone.webp":"3d73be5aa32c9c5c","photos/t/int-stair-tile.webp":"7a154c411df4974b","photos/t/int-tempa.webp":"93ab04146329c9d2","photos/t/int-terrazzo-2.webp":"e1bc042c44524b7c","photos/t/int-terrazzo.webp":"0280897d5446c694","photos/t/int-tex.webp":"2721e4e89b4c2291","photos/t/int-top-artificial.webp":"f814b4a20b17dba9","photos/t/int-top-ceramic-2.webp":"b6d394bb414a68fb","photos/t/int-top-ceramic.webp":"6e5c7a6d288ab162","photos/t/int-top-quartz-2.webp":"ef3fcc2b13560c10","photos/t/int-top-quartz.webp":"e2f1955d98e1b2b8","photos/t/int-top-stainless.webp":"1dc316412f01cdd9","photos/t/int-ubr-2.webp":"27cfc5ee744af3c5","photos/t/int-ubr.webp":"7382376dcce5f7fd","photos/t/int-wallpaint-2.webp":"13b1c3269c3dc65a","photos/t/int-wallpaint.webp":"c6dbf61d0ed7764a","photos/t/int-walltile-2.webp":"a7a8514ccc3a51e5","photos/t/int-walltile.webp":"bfa072ae0194c44a","photos/t/int-woodpanel-2.webp":"1ee0ccbd19655ffd","photos/t/int-woodpanel.webp":"e01b3cf524c2439c","photos/t/read-01.webp":"b2f4890417b1e9af","photos/t/read-02.webp":"f229c2afca0e5ebf","photos/t/read-03.webp":"4528145251063043","photos/t/read-04.webp":"dae9f8f83f0af421","photos/t/read-05.webp":"4c0885b7a350f303","photos/t/read-06.webp":"578350e3ee480a64","photos/t/read-07.webp":"e77e0a53eab248a5","photos/t/read-08.webp":"5ffa652472798d68","photos/t/roof-asbestos.webp":"b93f9fe256bbe716","photos/t/roof-metal.webp":"1db7909b04472d23","photos/t/roof-parapet.webp":"243a77f33172b4b4","photos/t/roof-sheet.webp":"53f0d09e3925e684","photos/t/roof-shingle-2.webp":"cc1339e86c017532","photos/t/roof-shingle.webp":"0a746929296b0def","photos/t/roof-tile-2.webp":"dec7fbbf75912eac","photos/t/roof-urethane.webp":"e2ff9854abb8181c","photos/t/sn-absolute-black.webp":"dc3173856278f49c","photos/t/sn-arabescato.webp":"d7875b6f139e4662","photos/t/sn-balmoral-red.webp":"c4932e47dd25f085","photos/t/sn-baltic-brown.webp":"52580f58369d1096","photos/t/sn-bianco-carrara.webp":"19f422f48432570a","photos/t/sn-black-galaxy.webp":"8ca26fa46340c00e","photos/t/sn-blue-bahia.webp":"5cf1df1dca84ec51","photos/t/sn-blue-pearl.webp":"cf1d727593758821","photos/t/sn-calacatta.webp":"9f2495253b559c8a","photos/t/sn-crema-marfil.webp":"bf80db3b98c9b3eb","photos/t/sn-emerald-pearl.webp":"4f0216902472154c","photos/t/sn-hanbaekok.webp":"aee71b7a551a6602","photos/t/sn-hwangdeung.webp":"0423ab5cfde33aa8","photos/t/sn-jeju-basalt.webp":"10a8e427c692b823","photos/t/sn-jura.webp":"5e545f6a3f3cf942","photos/t/sn-kashmir-white.webp":"9ba555aac08eca81","photos/t/sn-moleanos.webp":"43a8fc216de8a487","photos/t/sn-nero-impala.webp":"2be3b551cb37fe42","photos/t/sn-onyx.webp":"cd8467a71b78ed0c","photos/t/sn-rosa-porrino.webp":"da7cdab8c89cd367","photos/t/sn-rosso-levanto.webp":"8dbe405b647fbe77","photos/t/sn-sabi.webp":"4cde8c545bcaf94b","photos/t/sn-statuario.webp":"8c48bc59c7b47a1d","photos/t/sn-taj-mahal.webp":"74498ef76d79ff9e","photos/t/sn-tan-brown.webp":"a42fc577171f9a6f","photos/t/sn-thassos.webp":"a69be3b059bebf4d","photos/t/sn-travertine-noce.webp":"8a7030ff972246e9","photos/t/sn-travertino-romano.webp":"f2f0e53d11da52dc","photos/t/sn-ubatuba.webp":"69304741bdbcb834","photos/t/sn-zimbabwe-black.webp":"e245c4802bda8ecd","photos/t/type-dagagu.webp":"911d961b7d1a8308","photos/t/type-dajung.webp":"7c7c68c29aa4f5b4","photos/t/type-dandok.webp":"69379498175bce14","photos/t/type-dasedae.webp":"0c6d136f6c15db8e","photos/t/type-dosi.webp":"1ba67eae487ead35","photos/t/type-geunsaeng.webp":"7bf66d78d9af0a3a","photos/t/type-sangga.webp":"5ef2c3f30296eb0e","photos/t/win-glass.webp":"675038269fb8c715","photos/t/win-pvc.webp":"07770b2412a39072","photos/t/win-system.webp":"76dcc3ad84519133","ui.js":"bb79489da74aa97f","ui.css":"0525d0c252e9243e","manifest.webmanifest":"00e5df580b33f586","icons/apple-touch-icon.png":"26b95e6315fcc652","icons/favicon-32.png":"7e7209fe46d4ac60","icons/favicon.svg":"ae0b0abd1babd8e2","icons/icon-192.png":"56b0ee7376e39c3c","icons/icon-512.png":"557bfe0c5bc1cdfe","icons/maskable-512.png":"9974b2662c274a56","index.html":"0816bd78571ff1a2","data.js":"3ad4f895f1827dde","js/core.js":"c06949e31c6ced39","js/views-a.js":"843d665c5fac492c","js/views-b.js":"0b6d3cab6c9b4c32","js/views-c.js":"d5f98c1b3b2a7c9c","js/views-d.js":"d3cda2ed21a28569","js/views-e.js":"19882378a6976495","register.js":"547490945769b3fc"},"photos":{"photos/bond-english.webp":"9804b4709e4d3700","photos/bond-flemish.webp":"e54472b1af8d7203","photos/bond-stretcher.webp":"c0001105c2a0cfc2","photos/ext-al-sheet.webp":"722dd3e7622279c9","photos/ext-basalt-2.webp":"340a25db6375e112","photos/ext-basalt.webp":"7658d086173c5446","photos/ext-brick-tile.webp":"3e6e1ba4271635b7","photos/ext-cement-brick.webp":"a3cdeb2455f5110d","photos/ext-ceramic-siding.webp":"ec508ef1042e66a8","photos/ext-china-granite.webp":"99f7277a327c33ff","photos/ext-color-brick.webp":"11618eb14696233c","photos/ext-concrete-block-2.webp":"c46dbaf6912e350f","photos/ext-concrete-block.webp":"5939f427d114a189","photos/ext-corten.webp":"bc64a8d0c1d007f9","photos/ext-culture-stone.webp":"3c83af79c4f83d3c","photos/ext-dryvit-2.webp":"7babef4e002b4134","photos/ext-dryvit.webp":"0909409f17ece174","photos/ext-exposed-concrete.webp":"7b4c85e9ee1565b7","photos/ext-exterior-tile.webp":"2a8a17f9d7c6b238","photos/ext-fiber-cement.webp":"a35afd6e4386aa64","photos/ext-geochang.webp":"3e2aae7edb461f86","photos/ext-glass-2.webp":"68ede59e4482472a","photos/ext-glass-block.webp":"2d2b5010c41fdd87","photos/ext-glass.webp":"930868d1db5973f3","photos/ext-hwangdeung.webp":"59946ec5be214483","photos/ext-limestone-2.webp":"43b246c4ced3f254","photos/ext-limestone.webp":"8e1a5bb74ea1d93c","photos/ext-long-brick.webp":"e517747c18bb0a89","photos/ext-louver-2.webp":"2b2aa5ab8f10eb77","photos/ext-louver.webp":"53afd66b8ecdd1f1","photos/ext-machon.webp":"8b6a9bd76ac7f083","photos/ext-marble.webp":"53d55f00dfc6b595","photos/ext-old-brick-2.webp":"293dcc8149e56eb2","photos/ext-old-brick.webp":"8d303c5ff8d50e20","photos/ext-paint.webp":"98193d1eef36386b","photos/ext-pocheon.webp":"53dd6df7c917a983","photos/ext-polycarb.webp":"e57635b2c11257ac","photos/ext-railing.webp":"d0353f97739d22e5","photos/ext-red-brick.webp":"7ea8af668def6aaf","photos/ext-sabi.webp":"36ccbca5a14df42c","photos/ext-sandstone-2.webp":"de25e589b297931b","photos/ext-sandstone.webp":"fce1844b227cd66d","photos/ext-sandwich.webp":"d0b2109625db2612","photos/ext-slate-2.webp":"842ab517c47ebc30","photos/ext-slate.webp":"26a4cb8299236760","photos/ext-steel.webp":"959cf3efad495abd","photos/ext-stucco-2.webp":"8454f2521399f95a","photos/ext-stucco.webp":"03cdd6ef152783a0","photos/ext-terracotta.webp":"7f23ba5383142335","photos/ext-travertine.webp":"e2878ab4f782aad8","photos/ext-vinyl.webp":"634cbe6b4ece6be4","photos/ext-wood-2.webp":"ba75a5cfef28afed","photos/ext-wood.webp":"89aa81268adf694a","photos/ext-wpc.webp":"ec1be0d1de3e3050","photos/ext-zinc.webp":"eba0c32ffad22640","photos/fin-bush.webp":"4f0ddd2a44547895","photos/fin-flamed.webp":"b3cafd2f979f6d65","photos/fin-honed.webp":"7871a8997f9cacdb","photos/fin-polish.webp":"59946ec5be214483","photos/fin-rock.webp":"f8c62e6d74f4b494","photos/fin-sandblast.webp":"595a0c94315bd908","photos/fin-split.webp":"5939f427d114a189","photos/int-artwall.webp":"4e1b1735f3a2c680","photos/int-bathtile-2.webp":"c0dedeecc5e27401","photos/int-bathtile.webp":"5fdf4cccad668d4e","photos/int-cabinet.webp":"26643d8f3e8890e3","photos/int-carpet.webp":"0e2458fb9a8ff602","photos/int-door-abs.webp":"bb37f1b3fa317453","photos/int-door-fire.webp":"9424f8c4c2390f83","photos/int-door-wood.webp":"5318a65fe3f36476","photos/int-engineered.webp":"23d44f223ceefbd0","photos/int-epoxy.webp":"676eb3de0484f7e6","photos/int-exposed.webp":"8b8ffed8cd3abc8f","photos/int-gypsum.webp":"8caee3c43a200168","photos/int-handrail.webp":"f46f9399a396365b","photos/int-hapji.webp":"320dee537c07587c","photos/int-indirect.webp":"b181c21613dcb115","photos/int-junmun.webp":"250577a61b176ebf","photos/int-kangmaru.webp":"72ebf84269f788e4","photos/int-laminate.webp":"51f3e41806b3191e","photos/int-marble-floor-2.webp":"e1a8ca2fe04cb775","photos/int-marble-floor.webp":"c3e80414b05e868b","photos/int-microcement.webp":"3a089a82708764f1","photos/int-molding.webp":"72c8b6b5d0f5ccd9","photos/int-porcelain-floor.webp":"c2bba087981d8ed5","photos/int-silk.webp":"58c22a83448b0eed","photos/int-solid-2.webp":"bd52f407d6a1cc44","photos/int-solid.webp":"7639511c65694a95","photos/int-stair-stone-2.webp":"eec86aaa8f30ba87","photos/int-stair-stone.webp":"07e27a6f259673c2","photos/int-stair-tile.webp":"0bc50900111603d8","photos/int-tempa.webp":"6cd309e58839749b","photos/int-terrazzo-2.webp":"baf82e0b77965da4","photos/int-terrazzo.webp":"bbb8b9b25f651015","photos/int-tex.webp":"e753786bbb54633e","photos/int-top-artificial.webp":"8ea67c7512f5c011","photos/int-top-ceramic-2.webp":"e204935dbbf4b5cf","photos/int-top-ceramic.webp":"9ae69e111dddeb01","photos/int-top-quartz-2.webp":"db3b81eda67734da","photos/int-top-quartz.webp":"081fc68b0895c536","photos/int-top-stainless.webp":"739d372c0267a092","photos/int-ubr-2.webp":"7c50f94ab96782f2","photos/int-ubr.webp":"e9d5666e6e96f187","photos/int-wallpaint-2.webp":"613167481c4cd7a8","photos/int-wallpaint.webp":"010eb18ab6fbda21","photos/int-walltile-2.webp":"126df0353cdcfe8b","photos/int-walltile.webp":"fa730c1621b77b44","photos/int-woodpanel-2.webp":"f177f9a6acb74bcd","photos/int-woodpanel.webp":"85daf8b9fc39c5cb","photos/read-01.webp":"2148dfe0876d668b","photos/read-02.webp":"7b97872e43909909","photos/read-03.webp":"d6747e9246add08d","photos/read-04.webp":"3de4eecba53a6dd1","photos/read-05.webp":"7babef4e002b4134","photos/read-06.webp":"a54605a304d4378a","photos/read-07.webp":"98193d1eef36386b","photos/read-08.webp":"2804beda32119a28","photos/roof-asbestos.webp":"f1e1e6ba5762f503","photos/roof-metal.webp":"dd810ed756c7a803","photos/roof-parapet.webp":"cddd57160855a347","photos/roof-sheet.webp":"896e69cd04189ab4","photos/roof-shingle-2.webp":"63678d30d2b7711b","photos/roof-shingle.webp":"c2a72e30219e43a7","photos/roof-tile-2.webp":"62a6c1b7c3222ce6","photos/roof-urethane.webp":"ed4839c1b815703c","photos/sn-absolute-black.webp":"b7433e903104d4fd","photos/sn-arabescato.webp":"ae7ca86952cd74b1","photos/sn-balmoral-red.webp":"667bb29c63544d0a","photos/sn-baltic-brown.webp":"dbdcbd43fcb0c440","photos/sn-bianco-carrara.webp":"178f4e16c54adf79","photos/sn-black-galaxy.webp":"e3c994864fe7c857","photos/sn-blue-bahia.webp":"b8cdcdba09ad3edb","photos/sn-blue-pearl.webp":"8e0032c1b6a94323","photos/sn-calacatta.webp":"44eaaae4752e494d","photos/sn-crema-marfil.webp":"249e11907a917ef7","photos/sn-emerald-pearl.webp":"7226f177527af143","photos/sn-hanbaekok.webp":"851f6aa3ae01bae1","photos/sn-hwangdeung.webp":"fe3158995b5e24f6","photos/sn-jeju-basalt.webp":"3afa146421bf4e3b","photos/sn-jura.webp":"19c90be045e0055e","photos/sn-kashmir-white.webp":"1682076fff4dd65e","photos/sn-moleanos.webp":"075a6d1fdfe1ba2b","photos/sn-nero-impala.webp":"133be283c9c68b36","photos/sn-onyx.webp":"a1722a29f49b9b43","photos/sn-rosa-porrino.webp":"068ff507d76ef09b","photos/sn-rosso-levanto.webp":"23b14e038c149348","photos/sn-sabi.webp":"2fe9fa3788bff5f3","photos/sn-statuario.webp":"d9f6cc2f084da591","photos/sn-taj-mahal.webp":"f9d5188bdf6f9dbd","photos/sn-tan-brown.webp":"45ed149e2df2091b","photos/sn-thassos.webp":"4f804b6d93334f84","photos/sn-travertine-noce.webp":"97dd911164087614","photos/sn-travertino-romano.webp":"03eee81cfc77b13f","photos/sn-ubatuba.webp":"cc1bf703d90b0bdc","photos/sn-zimbabwe-black.webp":"922f300d148eb181","photos/type-dagagu.webp":"6cd157c4fd623c71","photos/type-dajung.webp":"e935f718a763f198","photos/type-dandok.webp":"b8a24e3c19144e2d","photos/type-dasedae.webp":"2c04a5f4bbfacea8","photos/type-dosi.webp":"4b48010ac7d57bda","photos/type-geunsaeng.webp":"e5c3a6c60f5cadb0","photos/type-sangga.webp":"8e0526f49b6e8e17","photos/win-glass.webp":"8df332e90a10bb37","photos/win-pvc.webp":"e383caaf5459f506","photos/win-system.webp":"ada25140332fb5fd"},"photoBytes":36054264,"fontCss":"https://fonts.googleapis.com/css2?family=Hahmlet:wght@300..800&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans+KR:wght@300;400;500;600;700&display=swap","chars":[10,10,32,126,176,176,179,179,183,183,215,215,223,224,227,228,231,234,237,237,241,241,243,243,246,246,248,248,252,252,269,269,8211,8212,8217,8217,8220,8221,8230,8230,8309,8309,8315,8315,8451,8451,8592,8592,8594,8594,8596,8596,8599,8599,8722,8722,8764,8764,8800,8800,8804,8804,8942,8942,9312,9324,9472,9472,9552,9552,9675,9675,9733,9733,10005,10005,12295,12295,12300,12301,12354,12354,12356,12356,12358,12358,12362,12368,12370,12371,12373,12373,12375,12380,12383,12385,12387,12388,12390,12394,12398,12403,12406,12406,12408,12409,12412,12412,12414,12423,12425,12429,12431,12431,12435,12435,12452,12452,12461,12461,12463,12465,12467,12467,12469,12469,12473,12473,12475,12475,12478,12478,12480,12480,12483,12484,12486,12486,12488,12489,12491,12491,12493,12493,12496,12497,12506,12506,12508,12509,12513,12513,12518,12518,12521,12523,12531,12531,12539,12540,12593,12594,12596,12596,12599,12601,12609,12611,12613,12622,12685,12685,13211,13211,13216,13217,13221,13221,13312,13312,19968,19969,19977,19979,19996,19997,20013,20013,20016,20016,20108,20108,20116,20117,20154,20154,20181,20181,20280,20280,20449,20449,20572,20572,20663,20663,20803,20803,20843,20843,20845,20845,20848,20848,20855,20855,20869,20869,20891,20891,20912,20912,20984,20986,20999,20999,21152,21152,21246,21246,21306,21306,21327,21327,21335,21335,21405,21405,21462,21462,21476,21476,21481,21481,21488,21488,21494,21494,21512,21512,22235,22235,22238,22238,22303,22303,22320,22320,22343,22343,22402,22402,22411,22411,22561,22561,22580,22580,22602,22602,22696,22696,22721,22721,22823,22823,22825,22826,23425,23425,23433,23433,23450,23450,23452,23452,23553,23553,23558,23558,23567,23567,23621,23621,23665,23665,23697,23697,23707,23707,23721,23721,24029,24030,24052,24052,24062,24062,24179,24179,24191,24191,24196,24196,24199,24199,24202,24202,24314,24314,24453,24453,24460,24460,24800,24800,24950,24950,25151,25151,25163,25163,25171,25171,25265,25265,25289,25289,25628,25628,25644,25644,25722,25722,25918,25919,25975,25975,26001,26001,26012,26012,26027,26027,26032,26032,26041,26041,26124,26124,26187,26187,26222,26222,26230,26230,26408,26408,26412,26412,26449,26449,26519,26519,26528,26528,26539,26539,26609,26609,26690,26691,26753,26753,26848,26848,26979,26979,27185,27185,27396,27396,27494,27494,27573,27573,27665,27665,27700,27700,27704,27704,27721,27721,27743,27743,27778,27778,27815,27815,27827,27827,27915,27915,27927,27927,27934,27934,27973,27973,27982,27982,28006,28006,28010,28010,28023,28023,28304,28304,28330,28330,28422,28422,28467,28467,28784,28784,28879,28879,29001,29001,29066,29066,29141,29141,29238,29238,29356,29356,29399,29399,29483,29483,29572,29572,29577,29577,29645,29645,29664,29664,29694,29694,29926,29926,30000,30000,30058,30058,30244,30244,30331,30331,30333,30334,30382,30382,30446,30446,30452,30452,30465,30465,30707,30707,30719,30719,30740,30740,31038,31038,31119,31119,31168,31168,31185,31185,31309,31309,31389,31389,31435,31435,31471,31471,31520,31520,31859,31859,32013,32013,32218,32218,32257,32257,32418,32418,32441,32441,32511,32511,32581,32581,32593,32593,32599,32599,32654,32654,32701,32701,32736,32737,32862,32862,33145,33145,33203,33203,33288,33288,33310,33310,33406,33406,33419,33419,33437,33437,33453,33453,33457,33457,33713,33714,33802,33802,33945,33945,34013,34013,34253,34253,34349,34349,34382,34382,34430,34430,34503,34503,34676,34676,34678,34678,35199,35199,35242,35242,35282,35282,35377,35377,35386,35386,36149,36149,36196,36196,36275,36275,36362,36362,36554,36554,36562,36562,36939,36939,36949,36949,36963,36963,37197,37197,37329,37329,37853,37853,38152,38152,38215,38215,38291,38291,38598,38598,38642,38642,38737,38738,38750,38750,38754,38754,38989,38989,39151,39151,39340,39340,39640,39640,40182,40182,40635,40635,40643,40644,40657,40657,40718,40718,40786,40786,40959,40959,44032,44033,44036,44036,44039,44040,44048,44054,44057,44057,44060,44060,44064,44064,44068,44068,44081,44081,44144,44145,44148,44148,44151,44152,44160,44161,44163,44163,44169,44169,44172,44172,44176,44176,44180,44180,44200,44201,44204,44204,44208,44208,44217,44217,44220,44221,44228,44228,44256,44257,44260,44260,44263,44264,44272,44273,44275,44275,44277,44277,44284,44284,44288,44288,44292,44292,44305,44305,44340,44340,44368,44368,44396,44397,44400,44400,44403,44405,44413,44413,44417,44417,44424,44424,44428,44428,44432,44432,44480,44480,44508,44508,44512,44512,44536,44536,44540,44540,44544,44545,44552,44553,44555,44555,44592,44592,44596,44596,44600,44600,44608,44609,44618,44618,44620,44622,44624,44624,44628,44628,44637,44637,44645,44645,44648,44648,44652,44652,44732,44732,44734,44734,44749,44749,44753,44753,44760,44760,44788,44788,44844,44845,44852,44852,44860,44861,44866,44867,44873,44873,44900,44900,44984,44985,44988,44988,44992,44992,45000,45000,45005,45005,45012,45012,45032,45032,45068,45068,45072,45072,45076,45076,45084,45084,45124,45124,45128,45128,45130,45130,45132,45132,45140,45140,45143,45143,45149,45149,45180,45180,45184,45184,45196,45196,45208,45209,45212,45212,45216,45217,45224,45225,45227,45231,45233,45233,45236,45236,45240,45240,45244,45244,45252,45252,45256,45257,45264,45264,45285,45285,45320,45321,45328,45328,45331,45331,45336,45336,45339,45339,45347,45349,45356,45356,45367,45367,45380,45380,45392,45392,45432,45433,45436,45436,45440,45440,45451,45451,45453,45453,45458,45459,45480,45480,45544,45544,45572,45573,45576,45576,45580,45580,45600,45600,45656,45656,45660,45660,45684,45684,45692,45692,45700,45700,45712,45712,45716,45716,45720,45721,45728,45728,45733,45734,45740,45740,45768,45769,45772,45772,45776,45776,45784,45784,45787,45787,45789,45789,45796,45798,45800,45800,45803,45806,45811,45813,45815,45815,45817,45817,45823,45824,45828,45828,45832,45832,45840,45840,45908,45909,45912,45912,45916,45916,45925,45925,45927,45927,45929,45929,45934,45934,45936,45937,45940,45940,45944,45944,45952,45952,45955,45955,45964,45964,46020,46021,46024,46024,46027,46028,46036,46036,46041,46041,46076,46076,46096,46096,46104,46104,46108,46108,46112,46112,46120,46121,46160,46161,46164,46164,46168,46168,46176,46177,46181,46181,46188,46188,46244,46244,46263,46263,46280,46280,46300,46301,46304,46304,46307,46308,46310,46310,46316,46317,46319,46319,46321,46321,46356,46356,46360,46360,46364,46364,46372,46372,46377,46378,46384,46385,46405,46405,46412,46412,46416,46416,46428,46428,46496,46496,46500,46500,46504,46504,46516,46516,46523,46524,46528,46528,46608,46609,46748,46749,46756,46756,46763,46763,46769,46769,46832,46832,46848,46848,46888,46889,46892,46892,46895,46896,46904,46904,46907,46907,46916,46916,46920,46920,46933,46933,46944,46944,46972,46973,46976,46976,46980,46980,46988,46989,46991,46993,46999,47001,47004,47004,47008,47008,47016,47017,47019,47020,47029,47029,47049,47049,47084,47085,47088,47088,47092,47092,47100,47101,47103,47105,47111,47113,47116,47116,47133,47133,47140,47141,47144,47144,47148,47148,47156,47157,47159,47161,47168,47168,47172,47172,47196,47197,47200,47200,47204,47204,47212,47213,47215,47215,47217,47217,47280,47280,47308,47308,47336,47337,47340,47340,47344,47344,47352,47352,47357,47357,47364,47364,47448,47448,47452,47452,47456,47456,47464,47464,47476,47476,47480,47480,47484,47484,47492,47493,47495,47495,47532,47533,47536,47536,47540,47540,47548,47549,47551,47551,47553,47553,47560,47561,47564,47564,47566,47566,47568,47569,47576,47576,47581,47582,47585,47585,47587,47588,47592,47592,47610,47610,47672,47673,47676,47676,47680,47680,47688,47688,47691,47691,47693,47693,47700,47700,47704,47704,47708,47708,47716,47716,47728,47728,47732,47732,47748,47749,47751,47751,47784,47785,47788,47788,47792,47792,47800,47800,47803,47803,47805,47805,47896,47896,47924,47926,47928,47928,47931,47932,47934,47934,47943,47943,47945,47945,48036,48036,48064,48064,48120,48121,48124,48124,48127,48128,48136,48136,48139,48139,48141,48141,48143,48143,48145,48145,48148,48150,48152,48152,48155,48157,48159,48159,48164,48165,48169,48169,48173,48173,48176,48177,48180,48180,48184,48184,48197,48197,48260,48260,48264,48264,48268,48268,48276,48277,48279,48279,48282,48282,48288,48288,48292,48292,48296,48296,48307,48307,48316,48317,48320,48320,48324,48324,48333,48333,48337,48337,48372,48373,48376,48376,48380,48380,48388,48389,48393,48393,48400,48400,48420,48420,48512,48513,48516,48516,48520,48521,48528,48528,48531,48531,48533,48533,48537,48537,48596,48596,48624,48624,48652,48652,48656,48656,48660,48660,48708,48709,48712,48712,48716,48716,48724,48724,48727,48727,48729,48729,48731,48731,48736,48736,48744,48744,48764,48764,48768,48768,48780,48780,48783,48783,48785,48785,48849,48849,48855,48855,48904,48905,48920,48920,48960,48960,48964,48964,48977,48977,49100,49100,49104,49104,49116,49116,49240,49240,49296,49296,49324,49325,49327,49328,49332,49332,49340,49340,49343,49343,49345,49345,49352,49353,49356,49356,49360,49360,49368,49368,49373,49373,49380,49380,49399,49399,49436,49438,49440,49440,49444,49444,49452,49452,49455,49457,49464,49464,49468,49468,49472,49472,49480,49480,49483,49483,49492,49492,49496,49496,49500,49500,49520,49520,49548,49549,49552,49552,49556,49556,49564,49564,49567,49567,49569,49569,49604,49604,49632,49632,49651,49651,49660,49660,49688,49689,49692,49692,49696,49696,49704,49704,49707,49707,49709,49709,49711,49711,49772,49772,49789,49789,49793,49793,49800,49800,49816,49816,49828,49828,49832,49832,49836,49836,49845,49845,49847,49847,49849,49849,49884,49885,49888,49888,49892,49892,49899,49901,49903,49903,49905,49905,49912,49912,49916,49916,49920,49920,49928,49928,49932,49933,49939,49939,50024,50025,50032,50032,50044,50044,50136,50137,50143,50144,50164,50164,50192,50192,50276,50277,50416,50416,50420,50420,50424,50424,50432,50432,50444,50444,50472,50473,50476,50476,50491,50491,50500,50501,50504,50504,50506,50506,50508,50508,50510,50510,50516,50517,50520,50521,50526,50526,50528,50529,50532,50532,50536,50536,50545,50545,50549,50549,50556,50557,50560,50560,50567,50567,50572,50572,50577,50577,50581,50581,50583,50583,50612,50613,50616,50617,50620,50621,50628,50633,50636,50636,50640,50640,50644,50644,50648,50648,50656,50656,50659,50659,50668,50670,50672,50672,50676,50676,50679,50679,50684,50685,50688,50689,50693,50696,50700,50700,50704,50704,50715,50715,50724,50725,50728,50728,50732,50732,50734,50734,50740,50741,50743,50743,50745,50745,50752,50753,50756,50756,50772,50772,50780,50780,50808,50808,50812,50812,50836,50837,50857,50857,50864,50865,50868,50868,50872,50872,50880,50881,50883,50883,50885,50885,50892,50892,50896,50896,50900,50900,50912,50912,50920,50920,50924,50924,50937,50937,50948,50948,50952,50952,50956,50956,50967,50967,50969,50969,50976,50977,50980,50980,50984,50984,50995,50995,50997,50997,51004,51004,51008,51008,51012,51012,51020,51021,51025,51025,51032,51032,51060,51061,51064,51064,51068,51069,51076,51077,51079,51081,51086,51086,51088,51089,51092,51092,51096,51096,51104,51105,51107,51107,51109,51110,51116,51117,51120,51120,51144,51144,51200,51201,51204,51204,51208,51208,51216,51217,51221,51222,51228,51229,51232,51232,51256,51256,51276,51276,51312,51313,51316,51316,51320,51320,51329,51329,51333,51333,51339,51340,51424,51424,51452,51453,51456,51456,51460,51460,51468,51469,51471,51471,51473,51473,51480,51480,51500,51500,51536,51536,51540,51540,51564,51564,51592,51593,51600,51600,51608,51609,51613,51613,51648,51649,51652,51652,51656,51656,51664,51665,51667,51667,51669,51669,51673,51674,51676,51677,51680,51680,51687,51687,51704,51704,51725,51725,51789,51789,51809,51809,51900,51901,51904,51904,51984,51984,52041,52041,52068,52068,52196,52196,52236,52237,52252,52252,52258,52258,52264,52265,52268,52268,52272,52272,52280,52280,52284,52286,52292,52293,52300,52300,52308,52308,52313,52313,52376,52377,52380,52380,52384,52384,52393,52393,52395,52395,52397,52397,52404,52404,52408,52408,52432,52432,52452,52452,52488,52489,52492,52492,52504,52504,52507,52507,52509,52509,52520,52520,52524,52524,52572,52572,52600,52600,52628,52629,52632,52632,52636,52636,52644,52644,52649,52649,52656,52656,52676,52676,52712,52712,52740,52740,52768,52769,52789,52789,52824,52825,52828,52828,52832,52832,52840,52841,52843,52843,52845,52845,52852,52852,52856,52856,52860,52860,52880,52880,52888,52888,52964,52965,52968,52968,52972,52972,52981,52981,52983,52985,52992,52992,53000,53000,53020,53020,53024,53024,53036,53036,53040,53040,53076,53076,53080,53080,53084,53084,53092,53092,53097,53097,53216,53216,53237,53237,53244,53244,53300,53300,53328,53328,53356,53356,53360,53360,53364,53364,53372,53372,53412,53412,53416,53416,53420,53420,53428,53428,53433,53433,53440,53441,53444,53444,53448,53448,53456,53457,53459,53459,53461,53461,53468,53469,53472,53472,53485,53485,53552,53553,53556,53556,53560,53560,53568,53568,53573,53573,53580,53581,53584,53584,53588,53588,53596,53596,53628,53628,53640,53640,53664,53665,53668,53668,53672,53672,53680,53681,53685,53685,53748,53748,53804,53804,53812,53812,53820,53820,53825,53825,53888,53888,53892,53892,53904,53904,53909,53909,53944,53945,53948,53948,53952,53952,53960,53960,54000,54001,54004,54004,54008,54008,54017,54017,54021,54021,54028,54028,54030,54030,54032,54032,54036,54036,54038,54038,54044,54044,54049,54049,54053,54053,54056,54057,54060,54060,54064,54064,54077,54077,54140,54140,54144,54144,54148,54148,54161,54161,54168,54169,54172,54172,54176,54176,54187,54187,54196,54196,54200,54200,54204,54204,54217,54217,54224,54224,54252,54253,54256,54256,54260,54260,54268,54268,54336,54336,54364,54364,54392,54393,54396,54396,54400,54400,54402,54402,54408,54409,54413,54413,54476,54476,54504,54504,54532,54532,54536,54536,54540,54540,54588,54589,54592,54592,54596,54596,54604,54604,54607,54607,54609,54609,54616,54617,54620,54620,54624,54624,54632,54633,54637,54637,54644,54645,54648,54648,54663,54665,54693,54693,54728,54728,54732,54732,54736,54736,54744,54744,54756,54756,54775,54775,54784,54785,54788,54788,54801,54801,54804,54805,54812,54812,54840,54841,54844,54844,54848,54848,54856,54856,54861,54861,54865,54865,54868,54869,54872,54872,54876,54876,54889,54889,54924,54925,54943,54943,54945,54945,54952,54952,54980,54980,54993,54993,55016,55016,55064,55064,55068,55068,55072,55072,55080,55080,55092,55092,55113,55113,55120,55121,55124,55124,55128,55129,55136,55137,55141,55141,55145,55145,55148,55148,55152,55152,55176,55176,55180,55180,55184,55184,55192,55193]};
const PREFIX = 'magam-dogam-';
const FILES = PREFIX + 'files-v1';
const FONTS = PREFIX + 'fonts-v1';
const KEEP = [FILES, FONTS];
const SCOPE = new URL(self.registration.scope);
const BASE = SCOPE.pathname; // 예: /magam-dogam/
const keyOf = (rel, h) => new URL(rel + '?v=' + h, SCOPE).href;
const NO_CACHE = new Set(['sw.js', 'version.json', '404.html']);

async function hex(buf) {
  const d = await crypto.subtle.digest('SHA-256', buf);
  return [...new Uint8Array(d)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
}

/* 해시 맞는지 보고 저장. 틀리면 던짐(덜 퍼진 배포를 잘못 저장하지 않게) */
/* 먼저 ?v 없는 주소로(브라우저가 막 받은 것 다시 씀) → 해시 다르면 ?v=해시 로 새로 받음 */
async function getVerified(rel, h) {
  const tries = [[new URL(rel, SCOPE).href, {}], [keyOf(rel, h), { cache: 'no-cache' }]];
  let why = '';
  for (const [u, o] of tries) {
    const res = await fetch(u, Object.assign({ credentials: 'same-origin' }, o));
    if (!res.ok) { why = res.status; continue; }
    const buf = await res.arrayBuffer();
    if ((await hex(buf)) === h) return new Response(buf, { status: 200, statusText: 'OK', headers: res.headers });
    why = '해시 다름';
  }
  throw new Error(rel + ' ' + why);
}

/* 해시 맞는 것만 저장(덜 퍼진 배포를 잘못 저장하지 않게) */
async function fetchStore(cache, rel, h) {
  const res = await getVerified(rel, h);
  await cache.put(keyOf(rel, h), res);
}

async function cachedKeys(cache) {
  return new Set((await cache.keys()).map((r) => r.url));
}

async function tell(msg, all) {
  const cs = await self.clients.matchAll({ type: 'window', includeUncontrolled: !!all });
  for (const c of cs) c.postMessage(msg);
}

/* 여러 개를 n 개씩 동시에 */
async function pool(items, n, fn) {
  let i = 0;
  const run = async () => { while (i < items.length) { const it = items[i++]; await fn(it); } };
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, run));
}

async function precache() {
  const cache = await caches.open(FILES);
  const have = await cachedKeys(cache);
  const list = Object.entries(M.core);
  const todo = list.filter(([rel, h]) => !have.has(keyOf(rel, h)));
  let done = list.length - todo.length;
  const total = list.length;
  await tell({ type: 'precache', version: M.version, done, total }, true);
  let last = 0;
  await pool(todo, 6, async ([rel, h]) => {
    let err;
    for (let k = 0; k < 3; k++) { try { await fetchStore(cache, rel, h); err = null; break; } catch (e) { err = e; } }
    if (err) throw err;
    done++;
    const now = Date.now();
    if (now - last > 150 || done === total) { last = now; tell({ type: 'precache', version: M.version, done, total }, true); }
  });
}

const isQuota = (err) => !!err && (err.name === 'QuotaExceededError' || err.code === 22);
let quotaHits = 0; // 저장 공간이 모자라 못 담은 횟수(사진 · status 로 알림)

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    /* 공간이 모자라 실패하면 창에 까닭을 알림(「새로 고침」만으로는 안 풀림) */
    try { await precache(); } catch (err) { if (isQuota(err)) await tell({ type: 'quota' }, true); throw err; }
    /* 첫 방문(앞 판 없음)이면 바로 켬. 앞 판이 있으면 applyUpdate 를 기다림 */
    if (!self.registration.active) await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(PREFIX) && !KEEP.includes(name)) await caches.delete(name);
    }
    /* 이 판 목록에 없는 열쇠(바뀐 해시·안 쓰는 사진) 지우기 */
    const cache = await caches.open(FILES);
    const want = new Set([
      ...Object.entries(M.core).map(([r, h]) => keyOf(r, h)),
      ...Object.entries(M.photos).map(([r, h]) => keyOf(r, h)),
    ]);
    for (const req of await cache.keys()) if (!want.has(req.url)) await cache.delete(req);
    await self.clients.claim();
  })());
});

/* ---------- 글꼴 조각 모두 저장 (사이트 글에 나오는 글자가 든 조각만) ---------- */
function usesRange(str) {
  const R = M.chars || [];
  const any = (a, b) => { // R = [시작, 끝, 시작, 끝 …] 정렬됨
    let lo = 0, hi = R.length / 2 - 1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (R[mid * 2 + 1] < a) lo = mid + 1; else hi = mid - 1; }
    return lo < R.length / 2 && R[lo * 2] <= b;
  };
  for (const part of str.split(',')) {
    const m = part.trim().match(/^U\+([0-9A-F?]+)(?:-([0-9A-F]+))?$/i);
    if (!m) return true;
    const a = parseInt(m[1].replace(/\?/g, '0'), 16);
    const b = m[2] ? parseInt(m[2], 16) : parseInt(m[1].replace(/\?/g, 'F'), 16);
    if (any(a, b)) return true;
  }
  return false;
}
const GCSS = 'https://fonts.googleapis.com/', GFILE = 'https://fonts.gstatic.com/';
const net = (u) => fetch(u, { mode: 'cors', credentials: 'omit' });
/* 글자 범위 「U+ac00-ac7f, U+20」 을 대소문자·순서 상관없이 같은 글로 (css 판 맞대기용) */
function rangeSig(str) {
  return String(str || '').split(',').map((p) => {
    const m = p.trim().match(/^U\+([0-9A-F?]+)(?:-([0-9A-F]+))?$/i);
    if (!m) return p.trim().toUpperCase();
    return parseInt(m[1].replace(/\?/g, '0'), 16) + '-' + (m[2] ? parseInt(m[2], 16) : parseInt(m[1].replace(/\?/g, 'F'), 16));
  }).filter(Boolean).sort().join(',');
}
const faceKey = (fa, st, w, ur) => [String(fa || '').trim().replace(/^['"]|['"]$/g, '').toLowerCase(),
  String(st || 'normal').trim().toLowerCase(), String(w || '400').trim().toLowerCase(), rangeSig(ur)].join('|');
/* css 글 → [{ key, range, urls }] (@font-face 한 칸씩) */
function cssFaces(css) {
  const out = [];
  for (const block of String(css).split('@font-face').slice(1)) {
    const g = (re) => (block.match(re) || [])[1];
    const range = g(/unicode-range:\s*([^;}]+)/);
    const urls = [...block.matchAll(/url\((['"]?)(https:\/\/fonts\.gstatic\.com\/[^)'"]+)\1\)/g)].map((m) => m[2]);
    out.push({ key: faceKey(g(/font-family:\s*([^;}]+)/), g(/font-style:\s*([^;}]+)/), g(/font-weight:\s*([^;}]+)/), range), range, urls });
  }
  return out;
}
async function cssTexts(cache) {
  const o = [];
  for (const req of await cache.keys()) if (req.url.startsWith(GCSS)) { const r = await cache.match(req); if (r) o.push(await r.text()); }
  return o;
}
/* 지금 저장된 css 어디에도 안 나오는 글꼴 파일(옛 판 조각) 지우기 */
async function pruneFonts(cache) {
  const ref = new Set();
  for (const css of await cssTexts(cache)) for (const f of cssFaces(css)) for (const u of f.urls) ref.add(u);
  for (const req of await cache.keys()) if (req.url.startsWith(GFILE) && !ref.has(req.url)) await cache.delete(req);
}
async function getFonts(cache, urls) {
  const have = new Set((await cache.keys()).map((r) => r.url));
  let failed = 0, bytes = 0, got = 0;
  await pool([...urls].filter((u) => !have.has(u)), 6, async (u) => {
    try {
      const r = await net(u);
      if (!r.ok) { failed++; return; }
      const buf = await r.arrayBuffer();
      await cache.put(u, new Response(buf, { status: 200, headers: r.headers }));
      bytes += buf.byteLength; got++;
    } catch (_) { failed++; }
  });
  return { failed, bytes, got };
}
/* css 가 새 판으로 바뀌면: 옛 css 에서 받아 둔 칸(같은 글꼴·굵기·글자 범위)의 새 조각을 받고 옛 조각은 지움 */
async function refitFonts(cache, oldCss, newCss) {
  const have = new Set((await cache.keys()).map((r) => r.url));
  const keep = new Set(cssFaces(oldCss).filter((f) => f.urls.some((u) => have.has(u))).map((f) => f.key));
  const urls = new Set();
  for (const f of cssFaces(newCss)) if (keep.has(f.key)) f.urls.forEach((u) => urls.add(u));
  await getFonts(cache, urls);
  await pruneFonts(cache);
}
/* 사이트 글에 나오는 글자가 든 조각 전부 (첫 방문 · 「모두 저장」 때) */
async function cacheFonts() {
  const cache = await caches.open(FONTS);
  if (M.fontCss) {
    /* css 는 늘 새로 받아 봄(Google 이 글꼴 판을 올렸으면 새 조각으로) · 안 되면 저장본 */
    try {
      const r = await net(M.fontCss);
      if (r.ok) {
        const txt = await r.text(), old = await cache.match(M.fontCss);
        const oldTxt = old ? await old.text() : null;
        await cache.put(M.fontCss, new Response(txt, { status: 200, headers: { 'content-type': 'text/css; charset=utf-8' } }));
        if (oldTxt != null && oldTxt !== txt) await refitFonts(cache, oldTxt, txt);
      }
    } catch (_) {}
  }
  const urls = new Set();
  for (const css of await cssTexts(cache)) {
    for (const f of cssFaces(css)) {
      if (f.range && !usesRange(f.range)) continue;
      f.urls.forEach((u) => urls.add(u));
    }
  }
  const r = await getFonts(cache, urls);
  await pruneFonts(cache);
  return { type: 'fonts', total: urls.size, done: urls.size - r.failed, failed: r.failed, fetched: r.got, bytes: r.bytes };
}

async function status() {
  const have = await cachedKeys(await caches.open(FILES));
  const c = Object.entries(M.core), p = Object.entries(M.photos);
  const missingPhotos = p.filter(([r, h]) => !have.has(keyOf(r, h))).map(([r]) => r);
  return {
    type: 'status', version: M.version,
    precache: { done: c.filter(([r, h]) => have.has(keyOf(r, h))).length, total: c.length },
    photos: { done: p.length - missingPhotos.length, total: p.length, bytes: M.photoBytes },
    missingPhotos, quotaHits,
  };
}

self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (d.type === 'SKIP_WAITING') { self.skipWaiting(); return; }
  /* 강제 새로 고침(Shift+F5)으로 이 손 밖에서 열린 창도 다시 맡음 → 판이 「준비 중」에 안 멈춤 */
  if (d.type === 'CLAIM') { e.waitUntil(self.clients.claim()); return; }
  if (d.type === 'CACHE_FONTS') {
    const port = e.ports && e.ports[0];
    e.waitUntil(cacheFonts().catch(() => ({ type: 'fonts', failed: -1 })).then((r) => port && port.postMessage(r)));
    return;
  }
  /* 저장본만 지워졌을 때(서비스 워커는 남음) 기본 파일 다시 채우기 */
  if (d.type === 'PRECACHE') {
    const port = e.ports && e.ports[0];
    e.waitUntil(precache().then(() => ({ ok: true }), (err) => ({ ok: false, quota: isQuota(err) })).then((r) => port && port.postMessage(r)));
    return;
  }
  if (d.type === 'STATUS') {
    const port = e.ports && e.ports[0];
    e.waitUntil(status().then((s) => (port ? port.postMessage(s) : e.source && e.source.postMessage(s))));
  }
});

/* ---------- 요청 ---------- */
function relOf(url) {
  if (url.origin !== SCOPE.origin || !url.pathname.startsWith(BASE)) return null;
  let rel;
  try { rel = decodeURIComponent(url.pathname.slice(BASE.length)); } catch (_) { return null; }
  return rel === '' ? 'index.html' : rel;
}

async function fromFiles(rel, h) {
  const cache = await caches.open(FILES);
  const key = keyOf(rel, h);
  const hit = await cache.match(key);
  if (hit) return hit;
  const res = await getVerified(rel, h);
  try { await cache.put(key, res.clone()); } catch (err) { /* 저장 못 해도(용량) 보여 주기는 함 */ if (isQuota(err)) quotaHits++; }
  return res;
}

async function fonts(e, req, url) {
  const cache = await caches.open(FONTS);
  const hit = await cache.match(req.url);
  const isCss = url.hostname === 'fonts.googleapis.com';
  if (hit && !isCss) return hit; // 글꼴 파일은 주소가 곧 판 → 저장본 그대로(망 안 씀)
  const oldCss = hit ? hit.clone() : null;
  const got = fetch(new Request(req.url, { mode: 'cors', credentials: 'omit' })).then(async (res) => {
    if (res.ok && res.type !== 'opaque') {
      try {
        await cache.put(req.url, res.clone());
        /* css 가 바뀌었으면 받아 둔 조각도 새 판으로 맞추고 옛 조각은 지움 */
        if (oldCss) { const a = await oldCss.text(), b = await res.clone().text(); if (a !== b) await refitFonts(cache, a, b); }
      } catch (_) { /* 저장 못 해도(공간 모자람) 받은 글꼴은 그대로 보여 줌 */ }
    }
    return res;
  });
  if (hit) { // css: 저장본 먼저 + 뒤에서 새로 고침
    const bg = got.catch(() => {});
    try { if (e.waitUntil) e.waitUntil(bg); } catch (_) {}
    return hit;
  }
  return got;
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(fonts(e, req, url).catch(() => Response.error()));
    return;
  }

  const rel = relOf(url);
  if (rel == null || NO_CACHE.has(rel)) return;

  if (req.mode === 'navigate') {
    /* 화면 요청 = 저장본 먼저 (#해시 화면은 모두 같은 index.html) */
    const target = M.core[rel] ? rel : (rel.includes('/') || /\.\w+$/.test(rel) ? null : 'index.html');
    if (!target) return;
    e.respondWith(fromFiles(target, M.core[target]).catch(() => caches.match(keyOf('index.html', M.core['index.html']))
      .then((r) => r || Response.error())));
    return;
  }

  const h = M.core[rel] || M.photos[rel];
  if (!h) return;
  e.respondWith(fromFiles(rel, h).catch(async () => {
    /* 큰 사진을 아직 안 받았고 인터넷도 없으면 → 저장된 작은 사진으로 대신 (깨진 그림 대신 흐린 그림) */
    const t = M.photos[rel] && rel.replace(/^photos\//, 'photos/t/');
    const hit = t && M.core[t] && await caches.match(keyOf(t, M.core[t]), { cacheName: FILES });
    if (!hit) return Response.error();
    const hd = new Headers(hit.headers);
    hd.set('x-dogam-fallback', 'thumb');
    return new Response(hit.body, { status: 200, statusText: 'OK', headers: hd });
  }));
});
