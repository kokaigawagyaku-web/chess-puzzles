// 問題データ。タイトル・ヒント・解説・紹介文はここを直接書き換えればページに反映される。
// 評価値は白視点（プラス＝白有利、マイナス＝黒有利）。#n は白のn手詰め、-#n は黒のn手詰め。#0 / -#0 はすでに詰みの局面。
// accepted は正解として受け付ける手（エンジン最善から30cp以内）。局面や正解手を変えるときは注意。
// history は問題の局面より前の対局の流れ（古い順）。各要素はその局面と、そこに至った手。
// eval は各局面の Stockfish 深さ16の評価値。history の eval、問題の局面の eval、best.line と played.continuation の各手の直後の eval、played.afterEval（実戦の手の直後）。
// ui は盤の下の前後ボタンや説明の文言。
window.PUZZLE_DATA = {
  "title": "実際の対局から学ぶチェス問題",
  "intro": "どれも実際の対局の局面。盤で手を指して考えてみよう。スマホでは、駒をタップしてから行き先をタップするか、駒をドラッグして動かせる。",
  "prompt": "この局面で何を指す？",
  "sections": [
    {
      "id": "take",
      "title": "取ると損（To Take Is A Mistake）",
      "intro": "取れる駒やポーンがあっても、取ると損になることがある。逆に、取ったあとの手順まで読んで得になるなら取っていい。"
    },
    {
      "id": "middle",
      "title": "中盤の大悪手を避けよう",
      "intro": "中盤で評価が大きく落ちた局面。相手の狙いと、自分の駒の守りを確かめよう。"
    },
    {
      "id": "pieceup",
      "title": "ピースアップからの逆転負け",
      "intro": "駒でリードしていたのに、1手で形勢が変わった終盤。"
    },
    {
      "id": "castle",
      "title": "キャスリングしよう",
      "intro": "キングが真ん中に残っている局面。キャスリングできるなら、ほかの手と比べてみよう。"
    },
    {
      "id": "endgame",
      "title": "終盤の大悪手を避けよう",
      "intro": "終盤で評価が大きく落ちた局面。相手の狙いや、自分の駒の守り、キングの位置を確かめよう。"
    }
  ],
  "problems": [
    {
      "id": "A1",
      "gameUrl": "https://www.chess.com/game/live/191016421962",
      "section": "take",
      "title": "中央のポーンを取る？取らない？",
      "hint": "c6のポーンでd5を取る手と、取らずに済ませる手を比べてみよう。取ったあと、d5にはどの駒が来られる？",
      "explanation": "実戦の15...cxd5?は自然な交換に見えるけど、16.Nxd5で白のナイトが中央のd5に出てくる。15...c5と中央を閉じれば、d5を白のナイトに渡さずに済む。15...Be7もほぼ同じくらいの評価。",
      "meta": "2026-12-28　Chess.com 15+10　黒番　負け",
      "ratings": "自分 1697 ／ 相手 1586",
      "fen": "r4rk1/1pqn1ppp/p1pp1bb1/3Pp3/4P3/2N4P/PPPQBPP1/3RNRK1 b - - 1 15",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "a1d1",
        "label": "15.Rd1"
      },
      "played": {
        "uci": "c6d5",
        "label": "15...cxd5",
        "mark": "?",
        "eval": "+0.54",
        "continuation": [
          {
            "uci": "c3d5",
            "label": "16.Nxd5",
            "eval": "+0.46"
          },
          {
            "uci": "c7c6",
            "label": "16...Qc6",
            "eval": "+0.48"
          },
          {
            "uci": "e2f3",
            "label": "17.Bf3",
            "eval": "+0.56"
          },
          {
            "uci": "f6d8",
            "label": "17...Bd8",
            "eval": "+0.56"
          }
        ],
        "afterEval": "+0.49"
      },
      "best": {
        "uci": "c6c5",
        "label": "15...c5",
        "eval": "-0.44",
        "line": [
          {
            "uci": "c6c5",
            "label": "15...c5",
            "eval": "-0.57"
          },
          {
            "uci": "a2a4",
            "label": "16.a4",
            "eval": "-0.52"
          },
          {
            "uci": "f6d8",
            "label": "16...Bd8",
            "eval": "-0.55"
          },
          {
            "uci": "e2g4",
            "label": "17.Bg4",
            "eval": "-0.52"
          },
          {
            "uci": "d7f6",
            "label": "17...Nf6",
            "eval": "-0.49"
          },
          {
            "uci": "d2e2",
            "label": "18.Qe2",
            "eval": "-0.53"
          },
          {
            "uci": "c5c4",
            "label": "18...c4",
            "eval": "-0.48"
          }
        ]
      },
      "accepted": [
        {
          "uci": "c6c5",
          "label": "15...c5",
          "eval": "-0.44"
        },
        {
          "uci": "f6e7",
          "label": "15...Be7",
          "eval": "-0.36"
        }
      ],
      "history": [
        {
          "fen": "rnb2rk1/ppq2ppp/2pp1b2/3Pp3/4P3/2NB1N2/PPP2PPP/R2Q1RK1 b - - 2 10",
          "uci": "e1g1",
          "label": "10.O-O",
          "eval": "-0.21"
        },
        {
          "fen": "rn3rk1/ppq2ppp/2pp1b2/3Pp3/4P1b1/2NB1N2/PPP2PPP/R2Q1RK1 w - - 3 11",
          "uci": "c8g4",
          "label": "10...Bg4",
          "eval": "+0.04"
        },
        {
          "fen": "rn3rk1/ppq2ppp/2pp1b2/3Pp3/4P1b1/2NB1N1P/PPP2PP1/R2Q1RK1 b - - 0 11",
          "uci": "h2h3",
          "label": "11.h3",
          "eval": "+0.14"
        },
        {
          "fen": "rn3rk1/ppq2ppp/2pp1b2/3Pp2b/4P3/2NB1N1P/PPP2PP1/R2Q1RK1 w - - 1 12",
          "uci": "g4h5",
          "label": "11...Bh5",
          "eval": "+0.15"
        },
        {
          "fen": "rn3rk1/ppq2ppp/2pp1b2/3Pp2b/4P3/2N2N1P/PPP1BPP1/R2Q1RK1 b - - 2 12",
          "uci": "d3e2",
          "label": "12.Be2",
          "eval": "+0.06"
        },
        {
          "fen": "r4rk1/ppqn1ppp/2pp1b2/3Pp2b/4P3/2N2N1P/PPP1BPP1/R2Q1RK1 w - - 3 13",
          "uci": "b8d7",
          "label": "12...Nd7",
          "eval": "+0.20"
        },
        {
          "fen": "r4rk1/ppqn1ppp/2pp1b2/3Pp2b/4P3/2N4P/PPP1BPP1/R2QNRK1 b - - 4 13",
          "uci": "f3e1",
          "label": "13.Ne1",
          "eval": "-0.24"
        },
        {
          "fen": "r4rk1/ppqn1ppp/2pp1bb1/3Pp3/4P3/2N4P/PPP1BPP1/R2QNRK1 w - - 5 14",
          "uci": "h5g6",
          "label": "13...Bg6",
          "eval": "-0.43"
        },
        {
          "fen": "r4rk1/ppqn1ppp/2pp1bb1/3Pp3/4P3/2N4P/PPPQBPP1/R3NRK1 b - - 6 14",
          "uci": "d1d2",
          "label": "14.Qd2",
          "eval": "-0.43"
        },
        {
          "fen": "r4rk1/1pqn1ppp/p1pp1bb1/3Pp3/4P3/2N4P/PPPQBPP1/R3NRK1 w - - 0 15",
          "uci": "a7a6",
          "label": "14...a6",
          "eval": "-0.36"
        }
      ],
      "eval": "-0.47"
    },
    {
      "id": "A2",
      "gameUrl": "https://www.chess.com/game/live/190427007490",
      "section": "take",
      "title": "取り返したら、斜めの線が開く",
      "hint": "d6の黒ポーンは、どの斜めの線をふさいでいる？取り返さずに、先にできることがあるかも。",
      "explanation": "d6の黒ポーンは、a3の白ビショップからf8の黒ビショップへの斜めの線をふさいでいた。実戦の12...dxe5?でその線が開き、13.Bxf8と取られた。12...Qa7なら、先にクイーン交換を持ちかけられる。",
      "meta": "2026-12-22　Chess.com 15+10　黒番　負け",
      "ratings": "自分 1702 ／ 相手 1681",
      "fen": "rn2kb1r/2q2ppp/b1pp4/p3P3/N3n3/BB3N1P/PPP2PP1/R2QK2R b KQkq - 0 12",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "d4e5",
        "label": "12.dxe5"
      },
      "played": {
        "uci": "d6e5",
        "label": "12...dxe5",
        "mark": "?",
        "eval": "+2.30",
        "continuation": [
          {
            "uci": "a3f8",
            "label": "13.Bxf8",
            "eval": "+2.23"
          },
          {
            "uci": "h8f8",
            "label": "13...Rxf8",
            "eval": "+2.00"
          },
          {
            "uci": "f3d2",
            "label": "14.Nd2",
            "eval": "+2.02"
          },
          {
            "uci": "e4d6",
            "label": "14...Nd6",
            "eval": "+2.19"
          }
        ],
        "afterEval": "+1.96"
      },
      "best": {
        "uci": "c7a7",
        "label": "12...Qa7",
        "eval": "+0.24",
        "line": [
          {
            "uci": "c7a7",
            "label": "12...Qa7",
            "eval": "+0.13"
          },
          {
            "uci": "f3d4",
            "label": "13.Nd4",
            "eval": "+0.24"
          },
          {
            "uci": "d6e5",
            "label": "13...dxe5",
            "eval": "+0.00"
          },
          {
            "uci": "d1f3",
            "label": "14.Qf3",
            "eval": "+0.33"
          },
          {
            "uci": "f8a3",
            "label": "14...Bxa3",
            "eval": "+0.23"
          },
          {
            "uci": "f3e4",
            "label": "15.Qxe4",
            "eval": "+0.18"
          },
          {
            "uci": "a7d4",
            "label": "15...Qxd4",
            "eval": "+0.24"
          }
        ]
      },
      "accepted": [
        {
          "uci": "c7a7",
          "label": "12...Qa7",
          "eval": "+0.24"
        }
      ],
      "history": [
        {
          "fen": "rnb1kb1r/ppq2ppp/2pp1n2/4p3/2BPP3/2N2N1P/PPPB1PP1/R2QK2R b KQkq - 4 7",
          "uci": "f1c4",
          "label": "7.Bc4",
          "eval": "+0.47"
        },
        {
          "fen": "rnb1kb1r/p1q2ppp/2pp1n2/1p2p3/2BPP3/2N2N1P/PPPB1PP1/R2QK2R w KQkq - 0 8",
          "uci": "b7b5",
          "label": "7...b5",
          "eval": "+0.47"
        },
        {
          "fen": "rnb1kb1r/p1q2ppp/2pp1n2/1p2p3/3PP3/1BN2N1P/PPPB1PP1/R2QK2R b KQkq - 1 8",
          "uci": "c4b3",
          "label": "8.Bb3",
          "eval": "-0.02"
        },
        {
          "fen": "rnb1kb1r/p1q2ppp/2pp1n2/4p3/1p1PP3/1BN2N1P/PPPB1PP1/R2QK2R w KQkq - 0 9",
          "uci": "b5b4",
          "label": "8...b4",
          "eval": "+0.61"
        },
        {
          "fen": "rnb1kb1r/p1q2ppp/2pp1n2/4p3/Np1PP3/1B3N1P/PPPB1PP1/R2QK2R b KQkq - 1 9",
          "uci": "c3a4",
          "label": "9.Na4",
          "eval": "+0.53"
        },
        {
          "fen": "rnb1kb1r/p1q2ppp/2pp4/4p3/Np1Pn3/1B3N1P/PPPB1PP1/R2QK2R w KQkq - 0 10",
          "uci": "f6e4",
          "label": "9...Nxe4",
          "eval": "+1.55"
        },
        {
          "fen": "rnb1kb1r/p1q2ppp/2pp4/4p3/NB1Pn3/1B3N1P/PPP2PP1/R2QK2R b KQkq - 0 10",
          "uci": "d2b4",
          "label": "10.Bxb4",
          "eval": "+1.87"
        },
        {
          "fen": "rnb1kb1r/2q2ppp/2pp4/p3p3/NB1Pn3/1B3N1P/PPP2PP1/R2QK2R w KQkq - 0 11",
          "uci": "a7a5",
          "label": "10...a5",
          "eval": "+2.00"
        },
        {
          "fen": "rnb1kb1r/2q2ppp/2pp4/p3p3/N2Pn3/BB3N1P/PPP2PP1/R2QK2R b KQkq - 1 11",
          "uci": "b4a3",
          "label": "11.Ba3",
          "eval": "+2.32"
        },
        {
          "fen": "rn2kb1r/2q2ppp/b1pp4/p3p3/N2Pn3/BB3N1P/PPP2PP1/R2QK2R w KQkq - 2 12",
          "uci": "c8a6",
          "label": "11...Ba6",
          "eval": "+1.96"
        }
      ],
      "eval": "+0.31"
    },
    {
      "id": "A3",
      "gameUrl": "https://lichess.org/DODoKpvd",
      "section": "take",
      "title": "ナイトを取り返して大丈夫？",
      "hint": "d4の黒ナイトを取り返したくなるけど、e3のポーンが動くと、g1のキングの斜めはどうなる？",
      "explanation": "実戦の17.exd4??でナイトを取り返したけど、e3が空いて17...Qxd4+のチェックを許し、そのあと白キングが攻められた。17.Bb2なら、ビショップを展開しながらd4のナイトに当てられる。17.Rb1もほぼ同じくらいの評価。",
      "meta": "2026-12-26　Lichess 15+10　白番　負け",
      "ratings": "自分 1886 ／ 相手 1739",
      "fen": "2kr3r/pp2bpp1/4p1p1/3q4/3n1PQ1/1P2P1N1/P5PP/R1B2RK1 w - - 0 17",
      "sideToMove": "white",
      "orientation": "white",
      "prevMove": {
        "uci": "c6d4",
        "label": "16...Nxd4"
      },
      "played": {
        "uci": "e3d4",
        "label": "17.exd4",
        "mark": "??",
        "eval": "-5.68",
        "continuation": [
          {
            "uci": "d5d4",
            "label": "17...Qxd4+",
            "eval": "-5.01"
          },
          {
            "uci": "g1h1",
            "label": "18.Kh1",
            "eval": "-5.35"
          },
          {
            "uci": "d4a1",
            "label": "18...Qxa1",
            "eval": "-6.07"
          },
          {
            "uci": "g4e2",
            "label": "19.Qe2",
            "eval": "-5.81"
          }
        ],
        "afterEval": "-5.82"
      },
      "best": {
        "uci": "c1b2",
        "label": "17.Bb2",
        "eval": "+0.02",
        "line": [
          {
            "uci": "c1b2",
            "label": "17.Bb2",
            "eval": "-0.05"
          },
          {
            "uci": "d4c6",
            "label": "17...Nc6",
            "eval": "-0.11"
          },
          {
            "uci": "b2g7",
            "label": "18.Bxg7",
            "eval": "-0.10"
          },
          {
            "uci": "h8g8",
            "label": "18...Rhg8",
            "eval": "-0.10"
          },
          {
            "uci": "g7b2",
            "label": "19.Bb2",
            "eval": "-0.07"
          },
          {
            "uci": "d5d2",
            "label": "19...Qd2",
            "eval": "-0.08"
          },
          {
            "uci": "b2c1",
            "label": "20.Bc1",
            "eval": "-0.24"
          }
        ]
      },
      "accepted": [
        {
          "uci": "c1b2",
          "label": "17.Bb2",
          "eval": "+0.02"
        },
        {
          "uci": "a1b1",
          "label": "17.Rb1",
          "eval": "-0.28"
        }
      ],
      "history": [
        {
          "fen": "r2qk2r/pp2bpp1/2n1p1p1/2p5/3PpPQ1/2P1P3/PP4PP/RNB2RK1 w kq - 2 12",
          "uci": "f8e7",
          "label": "11...Be7",
          "eval": "-1.03"
        },
        {
          "fen": "r2qk2r/pp2bpp1/2n1p1p1/2p5/3PpPQ1/2P1P3/PP1N2PP/R1B2RK1 b kq - 3 12",
          "uci": "b1d2",
          "label": "12.Nd2",
          "eval": "-1.15"
        },
        {
          "fen": "r3k2r/pp2bpp1/2nqp1p1/2p5/3PpPQ1/2P1P3/PP1N2PP/R1B2RK1 w kq - 4 13",
          "uci": "d8d6",
          "label": "12...Qd6",
          "eval": "+0.76"
        },
        {
          "fen": "r3k2r/pp2bpp1/2nqp1p1/2p5/3PNPQ1/2P1P3/PP4PP/R1B2RK1 b kq - 0 13",
          "uci": "d2e4",
          "label": "13.Nxe4",
          "eval": "+0.86"
        },
        {
          "fen": "r3k2r/pp2bpp1/2n1p1p1/2pq4/3PNPQ1/2P1P3/PP4PP/R1B2RK1 w kq - 1 14",
          "uci": "d6d5",
          "label": "13...Qd5",
          "eval": "+0.87"
        },
        {
          "fen": "r3k2r/pp2bpp1/2n1p1p1/2pq4/3P1PQ1/2P1P1N1/PP4PP/R1B2RK1 b kq - 2 14",
          "uci": "e4g3",
          "label": "14.Ng3",
          "eval": "+0.45"
        },
        {
          "fen": "2kr3r/pp2bpp1/2n1p1p1/2pq4/3P1PQ1/2P1P1N1/PP4PP/R1B2RK1 w - - 3 15",
          "uci": "e8c8",
          "label": "14...O-O-O",
          "eval": "+0.84"
        },
        {
          "fen": "2kr3r/pp2bpp1/2n1p1p1/2pq4/3P1PQ1/1PP1P1N1/P5PP/R1B2RK1 b - - 0 15",
          "uci": "b2b3",
          "label": "15.b3",
          "eval": "-0.01"
        },
        {
          "fen": "2kr3r/pp2bpp1/2n1p1p1/3q4/3p1PQ1/1PP1P1N1/P5PP/R1B2RK1 w - - 0 16",
          "uci": "c5d4",
          "label": "15...cxd4",
          "eval": "-0.05"
        },
        {
          "fen": "2kr3r/pp2bpp1/2n1p1p1/3q4/3P1PQ1/1P2P1N1/P5PP/R1B2RK1 b - - 0 16",
          "uci": "c3d4",
          "label": "16.cxd4",
          "eval": "-0.03"
        }
      ],
      "eval": "-0.05"
    },
    {
      "id": "A4",
      "gameUrl": "https://www.chess.com/game/live/190386837574",
      "section": "take",
      "title": "ポーンを取れるけど…",
      "hint": "f6のナイトは、キングの守りに役立っていない？ポーンを取る前に、ほかの駒の働きをよくする手を考えよう。",
      "explanation": "実戦の15...Nxd5??は、c4とe4の白ポーンに守られたポーンをナイトで取る手。f6のナイトがキングの近くから離れると、16.Nf5から白のナイトがe7を狙う。15...Rfc8のように、ルークを働かせる手のほうがいい。",
      "meta": "2026-12-22　Chess.com 15+10　黒番　負け",
      "ratings": "自分 1696 ／ 相手 1600",
      "fen": "r4rk1/ppqnbpp1/2pp1n1p/3Pp3/2P1P2N/2N4P/PP1BQPP1/R4RK1 b - - 0 15",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "d1e2",
        "label": "15.Qxe2"
      },
      "played": {
        "uci": "f6d5",
        "label": "15...Nxd5",
        "mark": "??",
        "eval": "+6.41",
        "continuation": [
          {
            "uci": "h4f5",
            "label": "16.Nf5",
            "eval": "+6.18"
          },
          {
            "uci": "d5c3",
            "label": "16...Nxc3",
            "eval": "+6.38"
          },
          {
            "uci": "f5e7",
            "label": "17.Nxe7+",
            "eval": "+6.13"
          },
          {
            "uci": "g8h7",
            "label": "17...Kh7",
            "eval": "+6.39"
          }
        ],
        "afterEval": "+6.29"
      },
      "best": {
        "uci": "f8c8",
        "label": "15...Rfc8",
        "eval": "+1.20",
        "line": [
          {
            "uci": "f8c8",
            "label": "15...Rfc8",
            "eval": "+1.17"
          },
          {
            "uci": "h4f5",
            "label": "16.Nf5",
            "eval": "+1.13"
          },
          {
            "uci": "e7f8",
            "label": "16...Bf8",
            "eval": "+1.11"
          },
          {
            "uci": "b2b3",
            "label": "17.b3",
            "eval": "+1.26"
          },
          {
            "uci": "a7a6",
            "label": "17...a6",
            "eval": "+1.10"
          },
          {
            "uci": "a1c1",
            "label": "18.Rac1",
            "eval": "+1.16"
          },
          {
            "uci": "c6d5",
            "label": "18...cxd5",
            "eval": "+1.14"
          }
        ]
      },
      "accepted": [
        {
          "uci": "f8c8",
          "label": "15...Rfc8",
          "eval": "+1.20"
        },
        {
          "uci": "h6h5",
          "label": "15...h5",
          "eval": "+1.24"
        },
        {
          "uci": "e7d8",
          "label": "15...Bd8",
          "eval": "+1.27"
        },
        {
          "uci": "f8b8",
          "label": "15...Rfb8",
          "eval": "+1.31"
        },
        {
          "uci": "f8e8",
          "label": "15...Rfe8",
          "eval": "+1.34"
        },
        {
          "uci": "f8d8",
          "label": "15...Rfd8",
          "eval": "+1.36"
        }
      ],
      "history": [
        {
          "fen": "rn3rk1/ppqbbppp/2pp1n2/3Pp1N1/2P1P3/2NB4/PP1B1PPP/R2Q1RK1 b - - 8 10",
          "uci": "f3g5",
          "label": "10.Ng5",
          "eval": "+0.36"
        },
        {
          "fen": "rn3rk1/ppqbbpp1/2pp1n1p/3Pp1N1/2P1P3/2NB4/PP1B1PPP/R2Q1RK1 w - - 0 11",
          "uci": "h7h6",
          "label": "10...h6",
          "eval": "+0.42"
        },
        {
          "fen": "rn3rk1/ppqbbpp1/2pp1n1p/3Pp3/2P1P3/2NB1N2/PP1B1PPP/R2Q1RK1 b - - 1 11",
          "uci": "g5f3",
          "label": "11.Nf3",
          "eval": "+0.43"
        },
        {
          "fen": "rn3rk1/ppq1bpp1/2pp1n1p/3Pp3/2P1P1b1/2NB1N2/PP1B1PPP/R2Q1RK1 w - - 2 12",
          "uci": "d7g4",
          "label": "11...Bg4",
          "eval": "+0.70"
        },
        {
          "fen": "rn3rk1/ppq1bpp1/2pp1n1p/3Pp3/2P1P1b1/2NB1N1P/PP1B1PP1/R2Q1RK1 b - - 0 12",
          "uci": "h2h3",
          "label": "12.h3",
          "eval": "+0.71"
        },
        {
          "fen": "rn3rk1/ppq1bpp1/2pp1n1p/3Pp2b/2P1P3/2NB1N1P/PP1B1PP1/R2Q1RK1 w - - 1 13",
          "uci": "g4h5",
          "label": "12...Bh5",
          "eval": "+0.71"
        },
        {
          "fen": "rn3rk1/ppq1bpp1/2pp1n1p/3Pp2b/2P1P3/2N2N1P/PP1BBPP1/R2Q1RK1 b - - 2 13",
          "uci": "d3e2",
          "label": "13.Be2",
          "eval": "+0.62"
        },
        {
          "fen": "r4rk1/ppqnbpp1/2pp1n1p/3Pp2b/2P1P3/2N2N1P/PP1BBPP1/R2Q1RK1 w - - 3 14",
          "uci": "b8d7",
          "label": "13...Nbd7",
          "eval": "+1.47"
        },
        {
          "fen": "r4rk1/ppqnbpp1/2pp1n1p/3Pp2b/2P1P2N/2N4P/PP1BBPP1/R2Q1RK1 b - - 4 14",
          "uci": "f3h4",
          "label": "14.Nh4",
          "eval": "+1.02"
        },
        {
          "fen": "r4rk1/ppqnbpp1/2pp1n1p/3Pp3/2P1P2N/2N4P/PP1BbPP1/R2Q1RK1 w - - 0 15",
          "uci": "h5e2",
          "label": "14...Bxe2",
          "eval": "+1.26"
        }
      ],
      "eval": "+1.01"
    },
    {
      "id": "B2",
      "gameUrl": "https://www.chess.com/game/live/190387932278",
      "section": "take",
      "title": "ビショップを交換する？",
      "hint": "e4の白ビショップはよく働いている。交換すると、どの駒がいなくなる？",
      "explanation": "15.Bxc6 Bxc6は等価交換だけど、e4で中央を押さえていた白ビショップが消える。実戦の15.Rad1は最善手で、ビショップを残してルークを中央に置いた。",
      "meta": "2026-12-22　Chess.com 15+10　白番　勝ち",
      "ratings": "自分 1701 ／ 相手 1552",
      "fen": "1r1q1rk1/pppb1pp1/2n1p2p/8/3PBb2/1PP2N2/PBQ2PPP/R3R1K1 w - - 5 15",
      "sideToMove": "white",
      "orientation": "white",
      "prevMove": {
        "uci": "f6d8",
        "label": "14...Qd8"
      },
      "played": {
        "uci": "a1d1",
        "label": "15.Rad1",
        "mark": "",
        "eval": "+1.86",
        "continuation": [
          {
            "uci": "f4d6",
            "label": "15...Bd6",
            "eval": "+1.83"
          },
          {
            "uci": "c2c1",
            "label": "16.Qc1",
            "eval": "+2.02"
          },
          {
            "uci": "b7b5",
            "label": "16...b5",
            "eval": "+1.84"
          },
          {
            "uci": "c3c4",
            "label": "17.c4",
            "eval": "+1.71"
          }
        ],
        "afterEval": "+1.74"
      },
      "best": {
        "uci": "a1d1",
        "label": "15.Rad1",
        "eval": "+1.86",
        "line": [
          {
            "uci": "a1d1",
            "label": "15.Rad1",
            "eval": "+1.74"
          },
          {
            "uci": "f4d6",
            "label": "15...Bd6",
            "eval": "+1.83"
          },
          {
            "uci": "c2c1",
            "label": "16.Qc1",
            "eval": "+2.02"
          },
          {
            "uci": "f7f5",
            "label": "16...f5",
            "eval": "+2.16"
          },
          {
            "uci": "e4b1",
            "label": "17.Bb1",
            "eval": "+1.90"
          },
          {
            "uci": "c6e7",
            "label": "17...Ne7",
            "eval": "+1.98"
          },
          {
            "uci": "c3c4",
            "label": "18.c4",
            "eval": "+1.93"
          }
        ]
      },
      "accepted": [
        {
          "uci": "a1d1",
          "label": "15.Rad1",
          "eval": "+1.86"
        },
        {
          "uci": "a2a3",
          "label": "15.a3",
          "eval": "+1.81"
        },
        {
          "uci": "c2e2",
          "label": "15.Qe2",
          "eval": "+1.73"
        },
        {
          "uci": "e4h7",
          "label": "15.Bh7+",
          "eval": "+1.73"
        },
        {
          "uci": "g2g3",
          "label": "15.g3",
          "eval": "+1.63"
        },
        {
          "uci": "c3c4",
          "label": "15.c4",
          "eval": "+1.56"
        }
      ],
      "history": [
        {
          "fen": "r2q1rk1/pppb1pp1/2nbpn1p/8/3Pp3/2PB1N2/PP1N1PPP/R1BQR1K1 w - - 0 10",
          "uci": "d5e4",
          "label": "9...dxe4",
          "eval": "+0.91"
        },
        {
          "fen": "r2q1rk1/pppb1pp1/2nbpn1p/8/3PN3/2PB1N2/PP3PPP/R1BQR1K1 b - - 0 10",
          "uci": "d2e4",
          "label": "10.Nxe4",
          "eval": "+0.84"
        },
        {
          "fen": "r2q1rk1/pppb1pp1/2nbp2p/8/3Pn3/2PB1N2/PP3PPP/R1BQR1K1 w - - 0 11",
          "uci": "f6e4",
          "label": "10...Nxe4",
          "eval": "+0.96"
        },
        {
          "fen": "r2q1rk1/pppb1pp1/2nbp2p/8/3PB3/2P2N2/PP3PPP/R1BQR1K1 b - - 0 11",
          "uci": "d3e4",
          "label": "11.Bxe4",
          "eval": "+0.95"
        },
        {
          "fen": "r4rk1/pppb1pp1/2nbpq1p/8/3PB3/2P2N2/PP3PPP/R1BQR1K1 w - - 1 12",
          "uci": "d8f6",
          "label": "11...Qf6",
          "eval": "+1.34"
        },
        {
          "fen": "r4rk1/pppb1pp1/2nbpq1p/8/3PB3/1PP2N2/P4PPP/R1BQR1K1 b - - 0 12",
          "uci": "b2b3",
          "label": "12.b3",
          "eval": "+0.66"
        },
        {
          "fen": "r4rk1/pppb1pp1/2n1pq1p/8/3PBb2/1PP2N2/P4PPP/R1BQR1K1 w - - 1 13",
          "uci": "d6f4",
          "label": "12...Bf4",
          "eval": "+1.61"
        },
        {
          "fen": "r4rk1/pppb1pp1/2n1pq1p/8/3PBb2/1PP2N2/PB3PPP/R2QR1K1 b - - 2 13",
          "uci": "c1b2",
          "label": "13.Bb2",
          "eval": "+2.22"
        },
        {
          "fen": "1r3rk1/pppb1pp1/2n1pq1p/8/3PBb2/1PP2N2/PB3PPP/R2QR1K1 w - - 3 14",
          "uci": "a8b8",
          "label": "13...Rab8",
          "eval": "+3.02"
        },
        {
          "fen": "1r3rk1/pppb1pp1/2n1pq1p/8/3PBb2/1PP2N2/PBQ2PPP/R3R1K1 b - - 4 14",
          "uci": "d1c2",
          "label": "14.Qc2",
          "eval": "+1.86"
        }
      ],
      "eval": "+1.92"
    },
    {
      "id": "B3",
      "gameUrl": "https://www.chess.com/game/live/190955322034",
      "section": "take",
      "title": "チェックしながらビショップを交換する？",
      "hint": "白のキングはまだ真ん中にいる。攻めるための駒を減らしていい？",
      "explanation": "15...Bxd2+ 16.Bxd2では、黒の黒マスのビショップが消える。実戦の15...g6は最善手で、f5のナイトを追い払い、ビショップを残して攻められる。",
      "meta": "2026-12-27　Chess.com 15+10　黒番　勝ち",
      "ratings": "自分 1708 ／ 相手 1612",
      "fen": "r2q1rk1/1bpn1ppn/p2p3p/1p2pNb1/6P1/1BPP3P/PP1NQP2/R1B1K1R1 b Q - 7 15",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "d1e2",
        "label": "15.Qe2"
      },
      "played": {
        "uci": "g7g6",
        "label": "15...g6",
        "mark": "",
        "eval": "-4.72",
        "continuation": [
          {
            "uci": "f5e3",
            "label": "16.Ne3",
            "eval": "-4.19"
          },
          {
            "uci": "d7c5",
            "label": "16...Nc5",
            "eval": "-4.14"
          },
          {
            "uci": "d2e4",
            "label": "17.Ne4",
            "eval": "-3.83"
          },
          {
            "uci": "g5f4",
            "label": "17...Bf4",
            "eval": "-4.31"
          }
        ],
        "afterEval": "-4.46"
      },
      "best": {
        "uci": "g7g6",
        "label": "15...g6",
        "eval": "-4.72",
        "line": [
          {
            "uci": "g7g6",
            "label": "15...g6",
            "eval": "-4.46"
          },
          {
            "uci": "f5e3",
            "label": "16.Ne3",
            "eval": "-4.19"
          },
          {
            "uci": "d7c5",
            "label": "16...Nc5",
            "eval": "-4.14"
          },
          {
            "uci": "d2e4",
            "label": "17.Ne4",
            "eval": "-3.83"
          },
          {
            "uci": "g5f4",
            "label": "17...Bf4",
            "eval": "-4.31"
          },
          {
            "uci": "f2f3",
            "label": "18.f3",
            "eval": "-4.15"
          },
          {
            "uci": "a6a5",
            "label": "18...a5",
            "eval": "-4.83"
          }
        ]
      },
      "accepted": [
        {
          "uci": "g7g6",
          "label": "15...g6",
          "eval": "-4.72"
        }
      ],
      "history": [
        {
          "fen": "r1bq1rk1/1ppnbpp1/p2p3p/4pN2/2B1n3/2PP3P/PP3PP1/RNBQK2R b KQ - 1 10",
          "uci": "h4f5",
          "label": "10.Nf5",
          "eval": "-1.92"
        },
        {
          "fen": "r1bq1rk1/1ppnbpp1/p2p1n1p/4pN2/2B5/2PP3P/PP3PP1/RNBQK2R w KQ - 2 11",
          "uci": "e4f6",
          "label": "10...Nef6",
          "eval": "-1.79"
        },
        {
          "fen": "r1bq1rk1/1ppnbpp1/p2p1n1p/4pN2/2B3P1/2PP3P/PP3P2/RNBQK2R b KQ - 0 11",
          "uci": "g2g4",
          "label": "11.g4",
          "eval": "-4.46"
        },
        {
          "fen": "r1bq1rk1/2pnbpp1/p2p1n1p/1p2pN2/2B3P1/2PP3P/PP3P2/RNBQK2R w KQ - 0 12",
          "uci": "b7b5",
          "label": "11...b5",
          "eval": "-3.68"
        },
        {
          "fen": "r1bq1rk1/2pnbpp1/p2p1n1p/1p2pN2/6P1/1BPP3P/PP3P2/RNBQK2R b KQ - 1 12",
          "uci": "c4b3",
          "label": "12.Bb3",
          "eval": "-3.45"
        },
        {
          "fen": "r2q1rk1/1bpnbpp1/p2p1n1p/1p2pN2/6P1/1BPP3P/PP3P2/RNBQK2R w KQ - 2 13",
          "uci": "c8b7",
          "label": "12...Bb7",
          "eval": "-2.33"
        },
        {
          "fen": "r2q1rk1/1bpnbpp1/p2p1n1p/1p2pN2/6P1/1BPP3P/PP3P2/RNBQK1R1 b Q - 3 13",
          "uci": "h1g1",
          "label": "13.Rg1",
          "eval": "-2.62"
        },
        {
          "fen": "r2q1rk1/1bpnbppn/p2p3p/1p2pN2/6P1/1BPP3P/PP3P2/RNBQK1R1 w Q - 4 14",
          "uci": "f6h7",
          "label": "13...Nh7",
          "eval": "-2.26"
        },
        {
          "fen": "r2q1rk1/1bpnbppn/p2p3p/1p2pN2/6P1/1BPP3P/PP1N1P2/R1BQK1R1 b Q - 5 14",
          "uci": "b1d2",
          "label": "14.Nd2",
          "eval": "-2.79"
        },
        {
          "fen": "r2q1rk1/1bpn1ppn/p2p3p/1p2pNb1/6P1/1BPP3P/PP1N1P2/R1BQK1R1 w Q - 6 15",
          "uci": "e7g5",
          "label": "14...Bg5",
          "eval": "-2.34"
        }
      ],
      "eval": "-4.12"
    },
    {
      "id": "B4",
      "gameUrl": "https://www.chess.com/game/live/190510148410",
      "section": "take",
      "title": "ポーンを取れるけど、先にやることがある",
      "hint": "14...Nxe4でポーンを取ると、f6のナイトはキング側から離れる。そのあと白のビショップはどこへ来る？",
      "explanation": "14...Nxe4はポーンを取れるけど、f6のナイトがキング側を離れると、15.Bxe5から16.Bxg7まで白ビショップに入られる。実戦の14...Ng6は最善手で、f8のナイトを出した。実戦ではこの2手後に同じポーンを取っている。",
      "meta": "2026-12-23　Chess.com 15+10　黒番　勝ち",
      "ratings": "自分 1700 ／ 相手 1651",
      "fen": "r1b1rnk1/ppq2ppp/2p2n2/4p3/1PP1P3/P1B2N1P/1Q2BPP1/R3K2R b KQ - 4 14",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "c2b2",
        "label": "14.Qb2"
      },
      "played": {
        "uci": "f8g6",
        "label": "14...Ng6",
        "mark": "",
        "eval": "-0.18",
        "continuation": [
          {
            "uci": "f3d2",
            "label": "15.Nd2",
            "eval": "-0.18"
          },
          {
            "uci": "g6f4",
            "label": "15...Nf4",
            "eval": "-0.17"
          },
          {
            "uci": "e2f1",
            "label": "16.Bf1",
            "eval": "-0.10"
          },
          {
            "uci": "f6d7",
            "label": "16...Nd7",
            "eval": "-0.08"
          }
        ],
        "afterEval": "-0.15"
      },
      "best": {
        "uci": "f8g6",
        "label": "14...Ng6",
        "eval": "-0.18",
        "line": [
          {
            "uci": "f8g6",
            "label": "14...Ng6",
            "eval": "-0.15"
          },
          {
            "uci": "f3d2",
            "label": "15.Nd2",
            "eval": "-0.18"
          },
          {
            "uci": "g6f4",
            "label": "15...Nf4",
            "eval": "-0.17"
          },
          {
            "uci": "e2f1",
            "label": "16.Bf1",
            "eval": "-0.10"
          },
          {
            "uci": "f6d7",
            "label": "16...Nd7",
            "eval": "-0.08"
          },
          {
            "uci": "g2g3",
            "label": "17.g3",
            "eval": "-0.07"
          },
          {
            "uci": "f4e6",
            "label": "17...Ne6",
            "eval": "-0.21"
          }
        ]
      },
      "accepted": [
        {
          "uci": "f8g6",
          "label": "14...Ng6",
          "eval": "-0.18"
        }
      ],
      "history": [
        {
          "fen": "rnb1k2r/ppq2ppp/2p2n2/4p3/1bP1P3/P1N2N1P/1P1B1PP1/R2QKB1R b KQkq - 0 9",
          "uci": "a2a3",
          "label": "9.a3",
          "eval": "+0.24"
        },
        {
          "fen": "rnb1k2r/ppq2ppp/2p2n2/4p3/2P1P3/P1b2N1P/1P1B1PP1/R2QKB1R w KQkq - 0 10",
          "uci": "b4c3",
          "label": "9...Bxc3",
          "eval": "+0.65"
        },
        {
          "fen": "rnb1k2r/ppq2ppp/2p2n2/4p3/2P1P3/P1B2N1P/1P3PP1/R2QKB1R b KQkq - 0 10",
          "uci": "d2c3",
          "label": "10.Bxc3",
          "eval": "+0.73"
        },
        {
          "fen": "r1b1k2r/ppqn1ppp/2p2n2/4p3/2P1P3/P1B2N1P/1P3PP1/R2QKB1R w KQkq - 1 11",
          "uci": "b8d7",
          "label": "10...Nbd7",
          "eval": "+0.86"
        },
        {
          "fen": "r1b1k2r/ppqn1ppp/2p2n2/4p3/2P1P3/P1B2N1P/1PQ2PP1/R3KB1R b KQkq - 2 11",
          "uci": "d1c2",
          "label": "11.Qc2",
          "eval": "+0.49"
        },
        {
          "fen": "r1b2rk1/ppqn1ppp/2p2n2/4p3/2P1P3/P1B2N1P/1PQ2PP1/R3KB1R w KQ - 3 12",
          "uci": "e8g8",
          "label": "11...O-O",
          "eval": "+0.64"
        },
        {
          "fen": "r1b2rk1/ppqn1ppp/2p2n2/4p3/1PP1P3/P1B2N1P/2Q2PP1/R3KB1R b KQ - 0 12",
          "uci": "b2b4",
          "label": "12.b4",
          "eval": "+0.22"
        },
        {
          "fen": "r1b1r1k1/ppqn1ppp/2p2n2/4p3/1PP1P3/P1B2N1P/2Q2PP1/R3KB1R w KQ - 1 13",
          "uci": "f8e8",
          "label": "12...Re8",
          "eval": "+0.53"
        },
        {
          "fen": "r1b1r1k1/ppqn1ppp/2p2n2/4p3/1PP1P3/P1B2N1P/2Q1BPP1/R3K2R b KQ - 2 13",
          "uci": "f1e2",
          "label": "13.Be2",
          "eval": "+0.01"
        },
        {
          "fen": "r1b1rnk1/ppq2ppp/2p2n2/4p3/1PP1P3/P1B2N1P/2Q1BPP1/R3K2R w KQ - 3 14",
          "uci": "d7f8",
          "label": "13...Nf8",
          "eval": "+0.72"
        }
      ],
      "eval": "-0.16"
    },
    {
      "id": "C1",
      "gameUrl": "https://www.chess.com/game/live/190319927140",
      "section": "take",
      "title": "守られているナイトを取る？",
      "hint": "f6の黒ナイトはg7のポーンに守られている。取ったあと、黒がクイーンを取りに来たらどうなる？",
      "explanation": "実戦の20.Bxf6は最善手。黒が20...Qxg3と白クイーンを取っても、21.Be5+のチェックから取り返せる。取ったあとの手順まで成り立つなら、取る手もいい手になる。",
      "meta": "2026-12-21　Chess.com 15+10　白番　勝ち",
      "ratings": "自分 1705 ／ 相手 1574",
      "fen": "r1b2k1r/pp4p1/4pnq1/3p2Bp/2pP4/2P3Q1/PP4PP/RN3RK1 w - - 4 20",
      "sideToMove": "white",
      "orientation": "white",
      "prevMove": {
        "uci": "f5g6",
        "label": "19...Qg6"
      },
      "played": {
        "uci": "g5f6",
        "label": "20.Bxf6",
        "mark": "",
        "eval": "+6.65",
        "continuation": [
          {
            "uci": "g6g3",
            "label": "20...Qxg3",
            "eval": "+6.24"
          },
          {
            "uci": "f6e5",
            "label": "21.Be5+",
            "eval": "+6.43"
          },
          {
            "uci": "f8g8",
            "label": "21...Kg8",
            "eval": "+6.42"
          },
          {
            "uci": "e5g3",
            "label": "22.Bxg3",
            "eval": "+6.23"
          }
        ],
        "afterEval": "+6.57"
      },
      "best": {
        "uci": "g5f6",
        "label": "20.Bxf6",
        "eval": "+6.65",
        "line": [
          {
            "uci": "g5f6",
            "label": "20.Bxf6",
            "eval": "+6.57"
          },
          {
            "uci": "g6g3",
            "label": "20...Qxg3",
            "eval": "+6.24"
          },
          {
            "uci": "f6e5",
            "label": "21.Be5+",
            "eval": "+6.43"
          },
          {
            "uci": "f8g8",
            "label": "21...Kg8",
            "eval": "+6.42"
          },
          {
            "uci": "e5g3",
            "label": "22.Bxg3",
            "eval": "+6.23"
          },
          {
            "uci": "h5h4",
            "label": "22...h4",
            "eval": "+6.28"
          },
          {
            "uci": "g3d6",
            "label": "23.Bd6",
            "eval": "+6.32"
          }
        ]
      },
      "accepted": [
        {
          "uci": "g5f6",
          "label": "20.Bxf6",
          "eval": "+6.65"
        }
      ],
      "history": [
        {
          "fen": "r1b2k1r/pp1nb1p1/4ppq1/3pP2p/2pPP3/2P2Q2/PPB3PP/RNB2RK1 w - - 0 15",
          "uci": "h7h5",
          "label": "14...h5",
          "eval": "+3.73"
        },
        {
          "fen": "r1b2k1r/pp1nb1p1/4pPq1/3p3p/2pPP3/2P2Q2/PPB3PP/RNB2RK1 b - - 0 15",
          "uci": "e5f6",
          "label": "15.exf6",
          "eval": "+3.94"
        },
        {
          "fen": "r1b2k1r/pp1n2p1/4pbq1/3p3p/2pPP3/2P2Q2/PPB3PP/RNB2RK1 w - - 0 16",
          "uci": "e7f6",
          "label": "15...Bxf6",
          "eval": "+6.24"
        },
        {
          "fen": "r1b2k1r/pp1n2p1/4pbq1/3pP2p/2pP4/2P2Q2/PPB3PP/RNB2RK1 b - - 0 16",
          "uci": "e4e5",
          "label": "16.e5",
          "eval": "+1.51"
        },
        {
          "fen": "r1b2k1r/pp1n2p1/4pb2/3pP2p/2pP4/2P2Q2/PPq3PP/RNB2RK1 w - - 0 17",
          "uci": "g6c2",
          "label": "16...Qxc2",
          "eval": "+1.17"
        },
        {
          "fen": "r1b2k1r/pp1n2p1/4pP2/3p3p/2pP4/2P2Q2/PPq3PP/RNB2RK1 b - - 0 17",
          "uci": "e5f6",
          "label": "17.exf6",
          "eval": "+1.39"
        },
        {
          "fen": "r1b2k1r/pp4p1/4pn2/3p3p/2pP4/2P2Q2/PPq3PP/RNB2RK1 w - - 0 18",
          "uci": "d7f6",
          "label": "17...Nxf6",
          "eval": "+1.62"
        },
        {
          "fen": "r1b2k1r/pp4p1/4pn2/3p2Bp/2pP4/2P2Q2/PPq3PP/RN3RK1 b - - 1 18",
          "uci": "c1g5",
          "label": "18.Bg5",
          "eval": "+1.77"
        },
        {
          "fen": "r1b2k1r/pp4p1/4pn2/3p1qBp/2pP4/2P2Q2/PP4PP/RN3RK1 w - - 2 19",
          "uci": "c2f5",
          "label": "18...Qf5",
          "eval": "+4.55"
        },
        {
          "fen": "r1b2k1r/pp4p1/4pn2/3p1qBp/2pP4/2P3Q1/PP4PP/RN3RK1 b - - 3 19",
          "uci": "f3g3",
          "label": "19.Qg3",
          "eval": "+4.88"
        }
      ],
      "eval": "+6.38"
    },
    {
      "id": "M1",
      "gameUrl": "https://www.chess.com/game/live/189977747888",
      "section": "middle",
      "title": "当たっているビショップを動かす？",
      "hint": "g5の白ビショップに黒クイーンが当たっている。ビショップがどいたら、g7の黒クイーンの斜めの線はどこまで通る？",
      "explanation": "実戦の22.Bf6??でビショップがg5を離れたため、黒クイーンからg2までの斜めの線が開き、22...Qxg2#になった。22.g3ならg2を守れた。",
      "meta": "2026-12-18　Chess.com 15+10　白番　負け",
      "ratings": "自分 1663 ／ 相手 1727",
      "fen": "r3k1r1/p1bn1pq1/4p3/1P1pPpBp/2pP3Q/2P2N1P/1P3PP1/R3R1K1 w q - 3 22",
      "sideToMove": "white",
      "orientation": "white",
      "prevMove": {
        "uci": "f8g7",
        "label": "21...Qg7"
      },
      "played": {
        "uci": "g5f6",
        "label": "22.Bf6",
        "mark": "??",
        "eval": "-#1",
        "continuation": [
          {
            "uci": "g7g2",
            "label": "22...Qxg2#",
            "eval": "#-0"
          }
        ],
        "afterEval": "-#1"
      },
      "best": {
        "uci": "g2g3",
        "label": "22.g3",
        "eval": "+4.18",
        "line": [
          {
            "uci": "g2g3",
            "label": "22.g3",
            "eval": "+4.05"
          },
          {
            "uci": "d7f8",
            "label": "22...Nf8",
            "eval": "+3.24"
          },
          {
            "uci": "h4f4",
            "label": "23.Qf4",
            "eval": "+4.08"
          },
          {
            "uci": "g7g6",
            "label": "23...Qg6",
            "eval": "+4.38"
          },
          {
            "uci": "a1a6",
            "label": "24.Ra6",
            "eval": "+4.18"
          },
          {
            "uci": "c7b6",
            "label": "24...Bb6",
            "eval": "+4.75"
          },
          {
            "uci": "g5f6",
            "label": "25.Bf6",
            "eval": "+4.35"
          }
        ]
      },
      "accepted": [
        {
          "uci": "g2g3",
          "label": "22.g3",
          "eval": "+4.18"
        }
      ],
      "history": [
        {
          "fen": "r3k2r/p1bnqp2/4p1pn/1p1pP2p/2pP4/2P2NQP/PPB2PP1/R1B1R1K1 w kq - 2 17",
          "uci": "g8h6",
          "label": "16...Nh6",
          "eval": "+3.37"
        },
        {
          "fen": "r3k2r/p1bnqp2/4p1pn/1p1pP1Bp/2pP4/2P2NQP/PPB2PP1/R3R1K1 b kq - 3 17",
          "uci": "c1g5",
          "label": "17.Bg5",
          "eval": "+3.18"
        },
        {
          "fen": "r3kq1r/p1bn1p2/4p1pn/1p1pP1Bp/2pP4/2P2NQP/PPB2PP1/R3R1K1 w kq - 4 18",
          "uci": "e7f8",
          "label": "17...Qf8",
          "eval": "+3.27"
        },
        {
          "fen": "r3kq1r/p1bn1p2/4p1pn/1p1pP1Bp/P1pP4/2P2NQP/1PB2PP1/R3R1K1 b kq - 0 18",
          "uci": "a2a4",
          "label": "18.a4",
          "eval": "+2.73"
        },
        {
          "fen": "r3kq1r/p1bn1p2/4p1p1/1p1pPnBp/P1pP4/2P2NQP/1PB2PP1/R3R1K1 w kq - 1 19",
          "uci": "h6f5",
          "label": "18...Nf5",
          "eval": "+4.01"
        },
        {
          "fen": "r3kq1r/p1bn1p2/4p1p1/1p1pPBBp/P1pP4/2P2NQP/1P3PP1/R3R1K1 b kq - 0 19",
          "uci": "c2f5",
          "label": "19.Bxf5",
          "eval": "+4.35"
        },
        {
          "fen": "r3kq1r/p1bn1p2/4p3/1p1pPpBp/P1pP4/2P2NQP/1P3PP1/R3R1K1 w kq - 0 20",
          "uci": "g6f5",
          "label": "19...gxf5",
          "eval": "+4.03"
        },
        {
          "fen": "r3kq1r/p1bn1p2/4p3/1P1pPpBp/2pP4/2P2NQP/1P3PP1/R3R1K1 b kq - 0 20",
          "uci": "a4b5",
          "label": "20.axb5",
          "eval": "+3.75"
        },
        {
          "fen": "r3kqr1/p1bn1p2/4p3/1P1pPpBp/2pP4/2P2NQP/1P3PP1/R3R1K1 w q - 1 21",
          "uci": "h8g8",
          "label": "20...Rg8",
          "eval": "+4.05"
        },
        {
          "fen": "r3kqr1/p1bn1p2/4p3/1P1pPpBp/2pP3Q/2P2N1P/1P3PP1/R3R1K1 b q - 2 21",
          "uci": "g3h4",
          "label": "21.Qh4",
          "eval": "+3.31"
        }
      ],
      "eval": "+3.53"
    },
    {
      "id": "M2",
      "gameUrl": "https://www.chess.com/game/live/190102672130",
      "section": "middle",
      "title": "駒が足りないときの一手",
      "hint": "白キングh2のまわりを、黒のクイーンとルークが狙っている。f2の白ポーンは守られている？",
      "explanation": "30...Rxf2+なら白キングへの攻めが続いた。実戦の30...Bd6??はその機会を逃し、白にキングを安全にする時間を与えた。しかもd6のビショップはd1の白ルークの利きに入った。",
      "meta": "2026-12-19　Chess.com 15+10　黒番　勝ち",
      "ratings": "自分 1676 ／ 相手 1658",
      "fen": "5r1k/1pq1b1pp/2p3r1/p7/P3Q3/6NP/1PP2P1K/3RRB2 b - - 0 30",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "f5g3",
        "label": "30.Nxg3"
      },
      "played": {
        "uci": "e7d6",
        "label": "30...Bd6",
        "mark": "??",
        "eval": "+5.65",
        "continuation": [
          {
            "uci": "h2h1",
            "label": "31.Kh1",
            "eval": "+5.62"
          },
          {
            "uci": "f8f2",
            "label": "31...Rxf2",
            "eval": "+4.88"
          },
          {
            "uci": "e4e3",
            "label": "32.Qe3",
            "eval": "+5.51"
          },
          {
            "uci": "f2f8",
            "label": "32...Rf8",
            "eval": "+5.27"
          }
        ],
        "afterEval": "+5.18"
      },
      "best": {
        "uci": "f8f2",
        "label": "30...Rxf2+",
        "eval": "-6.63",
        "line": [
          {
            "uci": "f8f2",
            "label": "30...Rxf2+",
            "eval": "-6.26"
          },
          {
            "uci": "f1g2",
            "label": "31.Bg2",
            "eval": "-6.87"
          },
          {
            "uci": "c7g3",
            "label": "31...Qxg3+",
            "eval": "-6.34"
          },
          {
            "uci": "h2h1",
            "label": "32.Kh1",
            "eval": "-6.19"
          },
          {
            "uci": "e7d6",
            "label": "32...Bd6",
            "eval": "-6.26"
          },
          {
            "uci": "d1d6",
            "label": "33.Rxd6",
            "eval": "-6.23"
          },
          {
            "uci": "g3d6",
            "label": "33...Qxd6",
            "eval": "-6.03"
          }
        ]
      },
      "accepted": [
        {
          "uci": "f8f2",
          "label": "30...Rxf2+",
          "eval": "-6.63"
        }
      ],
      "history": [
        {
          "fen": "r6k/1pq1b1pp/2p3r1/p2ppp2/P4n2/2Q2NPP/1PP2P1K/3RRB2 b - - 1 25",
          "uci": "c4c3",
          "label": "25.Qc3",
          "eval": "-5.11"
        },
        {
          "fen": "r6k/1pq1b1pp/2p3r1/p3pp2/P2p1n2/2Q2NPP/1PP2P1K/3RRB2 w - - 0 26",
          "uci": "d5d4",
          "label": "25...d4",
          "eval": "-0.11"
        },
        {
          "fen": "r6k/1pq1b1pp/2p3r1/p3pp2/P1Qp1n2/5NPP/1PP2P1K/3RRB2 b - - 1 26",
          "uci": "c3c4",
          "label": "26.Qc4",
          "eval": "-2.97"
        },
        {
          "fen": "r6k/1pq1b1pp/2p3r1/p4p2/P1Qppn2/5NPP/1PP2P1K/3RRB2 w - - 0 27",
          "uci": "e5e4",
          "label": "26...e4",
          "eval": "-3.07"
        },
        {
          "fen": "r6k/1pq1b1pp/2p3r1/p4p2/P1QNpn2/6PP/1PP2P1K/3RRB2 b - - 0 27",
          "uci": "f3d4",
          "label": "27.Nxd4",
          "eval": "-3.25"
        },
        {
          "fen": "r6k/1pq1b1pp/2p3r1/p4p1n/P1QNp3/6PP/1PP2P1K/3RRB2 w - - 1 28",
          "uci": "f4h5",
          "label": "27...Nh5",
          "eval": "+0.12"
        },
        {
          "fen": "r6k/1pq1b1pp/2p3r1/p4N1n/P1Q1p3/6PP/1PP2P1K/3RRB2 b - - 0 28",
          "uci": "d4f5",
          "label": "28.Nxf5",
          "eval": "+0.07"
        },
        {
          "fen": "5r1k/1pq1b1pp/2p3r1/p4N1n/P1Q1p3/6PP/1PP2P1K/3RRB2 w - - 1 29",
          "uci": "a8f8",
          "label": "28...Rf8",
          "eval": "+0.26"
        },
        {
          "fen": "5r1k/1pq1b1pp/2p3r1/p4N1n/P3Q3/6PP/1PP2P1K/3RRB2 b - - 0 29",
          "uci": "c4e4",
          "label": "29.Qxe4",
          "eval": "+0.21"
        },
        {
          "fen": "5r1k/1pq1b1pp/2p3r1/p4N2/P3Q3/6nP/1PP2P1K/3RRB2 w - - 0 30",
          "uci": "h5g3",
          "label": "29...Nxg3",
          "eval": "+0.23"
        }
      ],
      "eval": "-7.10"
    },
    {
      "id": "M3",
      "gameUrl": "https://www.chess.com/game/live/189681159692",
      "section": "middle",
      "title": "8段目の守り",
      "hint": "白のルークd7とクイーンf6が、黒キングg8の近くにいる。e8のルークが8段目を離れるとどうなる？",
      "explanation": "実戦の29...Re6??でe8のルークが8段目を離れ、30.Rd8+からの詰みを許した。29...Qxa2なら、守られていないa2のポーンを取りながら、e8のルークを8段目に残せた。",
      "meta": "2026-12-15　Chess.com 10分　黒番　負け",
      "ratings": "自分 1739 ／ 相手 1745",
      "fen": "4r1k1/pp1R1prp/1bp2Q2/8/7N/7P/P1q3P1/5R1K b - - 2 29",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "d1d7",
        "label": "29.Rd7"
      },
      "played": {
        "uci": "e8e6",
        "label": "29...Re6",
        "mark": "??",
        "eval": "#3",
        "continuation": [
          {
            "uci": "f6d8",
            "label": "30.Qd8+",
            "eval": "#2"
          },
          {
            "uci": "b6d8",
            "label": "30...Bxd8",
            "eval": "#2"
          },
          {
            "uci": "d7d8",
            "label": "31.Rxd8+",
            "eval": "#1"
          },
          {
            "uci": "e6e8",
            "label": "31...Re8",
            "eval": "#1"
          }
        ],
        "afterEval": "#3"
      },
      "best": {
        "uci": "c2a2",
        "label": "29...Qxa2",
        "eval": "-1.53",
        "line": [
          {
            "uci": "c2a2",
            "label": "29...Qxa2",
            "eval": "-1.52"
          },
          {
            "uci": "d7e7",
            "label": "30.Re7",
            "eval": "-2.05"
          },
          {
            "uci": "e8e7",
            "label": "30...Rxe7",
            "eval": "-1.81"
          },
          {
            "uci": "f6e7",
            "label": "31.Qxe7",
            "eval": "-1.65"
          },
          {
            "uci": "a2e6",
            "label": "31...Qe6",
            "eval": "-1.85"
          },
          {
            "uci": "e7b7",
            "label": "32.Qxb7",
            "eval": "-1.75"
          },
          {
            "uci": "g8h8",
            "label": "32...Kh8",
            "eval": "-1.63"
          }
        ]
      },
      "accepted": [
        {
          "uci": "c2a2",
          "label": "29...Qxa2",
          "eval": "-1.53"
        }
      ],
      "history": [
        {
          "fen": "r3r1k1/pp3p1p/1bp2p2/7Q/8/5N1P/P1P1q1P1/3R1R1K b - - 3 24",
          "uci": "d3d1",
          "label": "24.Rdd1",
          "eval": "-1.39"
        },
        {
          "fen": "r3r1k1/pp3p1p/1bp2p2/7Q/8/5N1P/P1q3P1/3R1R1K w - - 0 25",
          "uci": "e2c2",
          "label": "24...Qxc2",
          "eval": "-0.55"
        },
        {
          "fen": "r3r1k1/pp3p1p/1bp2p2/7Q/7N/7P/P1q3P1/3R1R1K b - - 1 25",
          "uci": "f3h4",
          "label": "25.Nh4",
          "eval": "-0.87"
        },
        {
          "fen": "r5k1/pp3p1p/1bp2p2/4r2Q/7N/7P/P1q3P1/3R1R1K w - - 2 26",
          "uci": "e8e5",
          "label": "25...Re5",
          "eval": "-0.81"
        },
        {
          "fen": "r5k1/pp3p1p/1bp2p2/4r3/6QN/7P/P1q3P1/3R1R1K b - - 3 26",
          "uci": "h5g4",
          "label": "26.Qg4+",
          "eval": "-0.90"
        },
        {
          "fen": "r5k1/pp3p1p/1bp2p2/6r1/6QN/7P/P1q3P1/3R1R1K w - - 4 27",
          "uci": "e5g5",
          "label": "26...Rg5",
          "eval": "-0.28"
        },
        {
          "fen": "r5k1/pp3p1p/1bp2p2/6r1/5Q1N/7P/P1q3P1/3R1R1K b - - 5 27",
          "uci": "g4f4",
          "label": "27.Qf4",
          "eval": "-1.62"
        },
        {
          "fen": "4r1k1/pp3p1p/1bp2p2/6r1/5Q1N/7P/P1q3P1/3R1R1K w - - 6 28",
          "uci": "a8e8",
          "label": "27...Re8",
          "eval": "-0.05"
        },
        {
          "fen": "4r1k1/pp3p1p/1bp2Q2/6r1/7N/7P/P1q3P1/3R1R1K b - - 0 28",
          "uci": "f4f6",
          "label": "28.Qxf6",
          "eval": "-0.06"
        },
        {
          "fen": "4r1k1/pp3prp/1bp2Q2/8/7N/7P/P1q3P1/3R1R1K w - - 1 29",
          "uci": "g5g7",
          "label": "28...Rg7",
          "eval": "-0.13"
        }
      ],
      "eval": "-1.56"
    },
    {
      "id": "M4",
      "gameUrl": "https://www.chess.com/game/live/190427007490",
      "section": "middle",
      "title": "クイーンをどかすなら、守りを外さないほうへ",
      "hint": "c6の黒クイーンは、c5のナイトとe4のビショップを守っている。クイーンを動かすなら、その守りが残るマスは？",
      "explanation": "実戦の25...Qe8??は白クイーンに当てる手だけど、c5のナイトとe4のビショップから守りが外れ、26.Qxc5でナイトを取られる。25...Qc8なら白クイーンに当てつつ、c5のナイトを守れた。",
      "meta": "2026-12-22　Chess.com 15+10　黒番　負け",
      "ratings": "自分 1702 ／ 相手 1681",
      "fen": "r4r2/5k1p/2qR2p1/p1n1Q3/2P1b3/7P/PP3PP1/4R1K1 b - - 2 25",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "d1d6",
        "label": "25.Rd6"
      },
      "played": {
        "uci": "c6e8",
        "label": "25...Qe8",
        "mark": "??",
        "eval": "+6.59",
        "continuation": [
          {
            "uci": "e5c5",
            "label": "26.Qxc5",
            "eval": "+6.04"
          },
          {
            "uci": "e8e7",
            "label": "26...Qe7",
            "eval": "+6.19"
          },
          {
            "uci": "c5d4",
            "label": "27.Qd4",
            "eval": "+6.41"
          },
          {
            "uci": "a8d8",
            "label": "27...Rad8",
            "eval": "+6.13"
          }
        ],
        "afterEval": "+6.47"
      },
      "best": {
        "uci": "c6c8",
        "label": "25...Qc8",
        "eval": "-5.42",
        "line": [
          {
            "uci": "c6c8",
            "label": "25...Qc8",
            "eval": "-4.64"
          },
          {
            "uci": "a2a3",
            "label": "26.a3",
            "eval": "-4.61"
          },
          {
            "uci": "f8e8",
            "label": "26...Re8",
            "eval": "-5.74"
          },
          {
            "uci": "e5f6",
            "label": "27.Qf6+",
            "eval": "-5.70"
          },
          {
            "uci": "f7g8",
            "label": "27...Kg8",
            "eval": "-6.25"
          },
          {
            "uci": "b2b4",
            "label": "28.b4",
            "eval": "-5.98"
          },
          {
            "uci": "c5b7",
            "label": "28...Nb7",
            "eval": "-5.60"
          }
        ]
      },
      "accepted": [
        {
          "uci": "c6c8",
          "label": "25...Qc8",
          "eval": "-5.42"
        }
      ],
      "history": [
        {
          "fen": "r1b1kr2/2q4p/2p2pp1/p1n1p3/B1P5/5N1P/PPQ2PP1/3RR1K1 b q - 3 20",
          "uci": "b3a4",
          "label": "20.Ba4",
          "eval": "-1.01"
        },
        {
          "fen": "r3kr2/2q4p/2p2pp1/p1n1pb2/B1P5/5N1P/PPQ2PP1/3RR1K1 w q - 4 21",
          "uci": "c8f5",
          "label": "20...Bf5",
          "eval": "-1.06"
        },
        {
          "fen": "r3kr2/2q4p/2B2pp1/p1n1pb2/2P5/5N1P/PPQ2PP1/3RR1K1 b q - 0 21",
          "uci": "a4c6",
          "label": "21.Bxc6+",
          "eval": "-3.36"
        },
        {
          "fen": "r3kr2/7p/2q2pp1/p1n1pb2/2P5/5N1P/PPQ2PP1/3RR1K1 w q - 0 22",
          "uci": "c7c6",
          "label": "21...Qxc6",
          "eval": "-4.15"
        },
        {
          "fen": "r3kr2/7p/2q2pp1/p1n1pb2/2P5/2Q2N1P/PP3PP1/3RR1K1 b q - 1 22",
          "uci": "c2c3",
          "label": "22.Qc3",
          "eval": "-4.74"
        },
        {
          "fen": "r3kr2/7p/2q2pp1/p1n1p3/2P1b3/2Q2N1P/PP3PP1/3RR1K1 w q - 2 23",
          "uci": "f5e4",
          "label": "22...Be4",
          "eval": "-3.44"
        },
        {
          "fen": "r3kr2/7p/2q2pp1/p1n1N3/2P1b3/2Q4P/PP3PP1/3RR1K1 b q - 0 23",
          "uci": "f3e5",
          "label": "23.Nxe5",
          "eval": "-3.48"
        },
        {
          "fen": "r3kr2/7p/2q3p1/p1n1p3/2P1b3/2Q4P/PP3PP1/3RR1K1 w q - 0 24",
          "uci": "f6e5",
          "label": "23...fxe5",
          "eval": "-3.53"
        },
        {
          "fen": "r3kr2/7p/2q3p1/p1n1Q3/2P1b3/7P/PP3PP1/3RR1K1 b q - 0 24",
          "uci": "c3e5",
          "label": "24.Qxe5+",
          "eval": "-5.55"
        },
        {
          "fen": "r4r2/5k1p/2q3p1/p1n1Q3/2P1b3/7P/PP3PP1/3RR1K1 w - - 1 25",
          "uci": "e8f7",
          "label": "24...Kf7",
          "eval": "-5.39"
        }
      ],
      "eval": "-4.86"
    },
    {
      "id": "M5",
      "gameUrl": "https://www.chess.com/game/live/189979142398",
      "section": "middle",
      "title": "クイーン交換を持ちかける？",
      "hint": "黒はg6とg8のルーク、b7のビショップで白キングの前を狙っている。クイーンを交換すると、その攻めはどうなる？",
      "explanation": "実戦の29...Qe6??はクイーン交換を持ちかける手。30.Qxe6 fxe6のあと、31.Ra7で白ルークが7段目に入り、守りのないb7のビショップに当たる。29...Kh8ならクイーンを残して攻めを続けられた。",
      "meta": "2026-12-18　Chess.com 15+10　黒番　引き分け",
      "ratings": "自分 1662 ／ 相手 1622",
      "fen": "6r1/1b3p1k/1q3Prp/1pp1pQ2/7P/1P1P4/1PP2RP1/R6K b - - 0 29",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "h3h4",
        "label": "29.h4"
      },
      "played": {
        "uci": "b6e6",
        "label": "29...Qe6",
        "mark": "??",
        "eval": "+3.46",
        "continuation": [
          {
            "uci": "f5e6",
            "label": "30.Qxe6",
            "eval": "+2.85"
          },
          {
            "uci": "f7e6",
            "label": "30...fxe6",
            "eval": "+2.63"
          },
          {
            "uci": "a1a7",
            "label": "31.Ra7",
            "eval": "+2.82"
          },
          {
            "uci": "g8b8",
            "label": "31...Rb8",
            "eval": "+2.76"
          }
        ],
        "afterEval": "+2.81"
      },
      "best": {
        "uci": "h7h8",
        "label": "29...Kh8",
        "eval": "-8.67",
        "line": [
          {
            "uci": "h7h8",
            "label": "29...Kh8",
            "eval": "-8.16"
          },
          {
            "uci": "f5h5",
            "label": "30.Qh5",
            "eval": "-8.27"
          },
          {
            "uci": "b6e6",
            "label": "30...Qe6",
            "eval": "-8.03"
          },
          {
            "uci": "f2f3",
            "label": "31.Rf3",
            "eval": "-8.39"
          },
          {
            "uci": "b7f3",
            "label": "31...Bxf3",
            "eval": "-7.90"
          },
          {
            "uci": "h5f3",
            "label": "32.Qxf3",
            "eval": "-7.79"
          },
          {
            "uci": "g6g3",
            "label": "32...Rg3",
            "eval": "-8.76"
          }
        ]
      },
      "accepted": [
        {
          "uci": "h7h8",
          "label": "29...Kh8",
          "eval": "-8.67"
        }
      ],
      "history": [
        {
          "fen": "3r1r2/Rbq2p1k/2p2P1p/1p2p3/8/1P1P2QP/1PP3P1/5R1K b - - 0 24",
          "uci": "f5f6",
          "label": "24.f6",
          "eval": "-5.47"
        },
        {
          "fen": "3r2r1/Rbq2p1k/2p2P1p/1p2p3/8/1P1P2QP/1PP3P1/5R1K w - - 1 25",
          "uci": "f8g8",
          "label": "24...Rg8",
          "eval": "-5.89"
        },
        {
          "fen": "3r2r1/Rbq2p1k/2p2P1p/1p2p3/8/1P1P1Q1P/1PP3P1/5R1K b - - 2 25",
          "uci": "g3f3",
          "label": "25.Qf3",
          "eval": "-5.14"
        },
        {
          "fen": "3r2r1/Rb3p1k/1qp2P1p/1p2p3/8/1P1P1Q1P/1PP3P1/5R1K w - - 3 26",
          "uci": "c7b6",
          "label": "25...Qb6",
          "eval": "-4.86"
        },
        {
          "fen": "3r2r1/1b3p1k/1qp2P1p/1p2p3/8/1P1P1Q1P/1PP3P1/R4R1K b - - 4 26",
          "uci": "a7a1",
          "label": "26.Raa1",
          "eval": "-6.83"
        },
        {
          "fen": "3r2r1/1b3p1k/1q3P1p/1pp1p3/8/1P1P1Q1P/1PP3P1/R4R1K w - - 0 27",
          "uci": "c6c5",
          "label": "26...c5",
          "eval": "-7.27"
        },
        {
          "fen": "3r2r1/1b3p1k/1q3P1p/1pp1pQ2/8/1P1P3P/1PP3P1/R4R1K b - - 1 27",
          "uci": "f3f5",
          "label": "27.Qf5+",
          "eval": "-7.25"
        },
        {
          "fen": "3r4/1b3p1k/1q3Prp/1pp1pQ2/8/1P1P3P/1PP3P1/R4R1K w - - 2 28",
          "uci": "g8g6",
          "label": "27...Rg6",
          "eval": "-6.66"
        },
        {
          "fen": "3r4/1b3p1k/1q3Prp/1pp1pQ2/8/1P1P3P/1PP2RP1/R6K b - - 3 28",
          "uci": "f1f2",
          "label": "28.Rf2",
          "eval": "-6.29"
        },
        {
          "fen": "6r1/1b3p1k/1q3Prp/1pp1pQ2/8/1P1P3P/1PP2RP1/R6K w - - 4 29",
          "uci": "d8g8",
          "label": "28...Rg8",
          "eval": "-6.75"
        }
      ],
      "eval": "-8.27"
    },
    {
      "id": "M6",
      "gameUrl": "https://lichess.org/OYEz3Z7B",
      "section": "middle",
      "title": "自分のキングのまわりに相手の駒がいる",
      "hint": "f1の白キングの近くに、f3の黒クイーン、h5の黒ナイト、h2の黒ビショップがいる。ルークで黒ルークに当てる前に、キングは大丈夫？",
      "explanation": "実戦の29.Rd8??は黒ルークに当てる手だけど、自分のキングへの攻めを放置し、29...Ng3+ 30.Ke1 Qe2#で詰んだ。29.Ke1と先にキングが動けば、この詰みを防げた。",
      "meta": "2026-12-13　Lichess 15+10　白番　負け",
      "ratings": "自分 1871 ／ 相手 1995",
      "fen": "5r1k/p3Q2p/6p1/2P4n/3R4/2P1Bq2/PP3P1b/5K2 w - - 0 29",
      "sideToMove": "white",
      "orientation": "white",
      "prevMove": {
        "uci": "e5h2",
        "label": "28...Bxh2"
      },
      "played": {
        "uci": "d4d8",
        "label": "29.Rd8",
        "mark": "??",
        "eval": "-#2",
        "continuation": [
          {
            "uci": "h5g3",
            "label": "29...Ng3+",
            "eval": "-#1"
          },
          {
            "uci": "f1e1",
            "label": "30.Ke1",
            "eval": "-#1"
          },
          {
            "uci": "f3e2",
            "label": "30...Qe2#",
            "eval": "#-0"
          }
        ],
        "afterEval": "-#2"
      },
      "best": {
        "uci": "f1e1",
        "label": "29.Ke1",
        "eval": "+0.00",
        "line": [
          {
            "uci": "f1e1",
            "label": "29.Ke1",
            "eval": "+0.00"
          },
          {
            "uci": "f8f7",
            "label": "29...Rf7",
            "eval": "+0.00"
          },
          {
            "uci": "e7e8",
            "label": "30.Qe8+",
            "eval": "+0.00"
          },
          {
            "uci": "h8g7",
            "label": "30...Kg7",
            "eval": "+0.00"
          },
          {
            "uci": "d4d7",
            "label": "31.Rd7",
            "eval": "+0.00"
          },
          {
            "uci": "f7d7",
            "label": "31...Rxd7",
            "eval": "+0.00"
          },
          {
            "uci": "e8d7",
            "label": "32.Qxd7+",
            "eval": "+0.00"
          }
        ]
      },
      "accepted": [
        {
          "uci": "f1e1",
          "label": "29.Ke1",
          "eval": "+0.00"
        }
      ],
      "history": [
        {
          "fen": "5r1k/pp4bp/5np1/2P3B1/3R4/1QP5/PP3P1P/4q1K1 w - - 2 24",
          "uci": "e4e1",
          "label": "23...Qe1+",
          "eval": "-#9"
        },
        {
          "fen": "5r1k/pp4bp/5np1/2P3B1/3R4/1QP5/PP3PKP/4q3 b - - 3 24",
          "uci": "g1g2",
          "label": "24.Kg2",
          "eval": "-#9"
        },
        {
          "fen": "5r1k/pp4bp/6p1/2P3Bn/3R4/1QP5/PP3PKP/4q3 w - - 4 25",
          "uci": "f6h5",
          "label": "24...Nh5",
          "eval": "-4.26"
        },
        {
          "fen": "5r1k/pp4bp/6p1/2P4n/3R4/1QP1B3/PP3PKP/4q3 b - - 5 25",
          "uci": "g5e3",
          "label": "25.Be3",
          "eval": "-4.36"
        },
        {
          "fen": "5r1k/pp4bp/6p1/2P4n/3R4/1QP1B3/PP2qPKP/8 w - - 6 26",
          "uci": "e1e2",
          "label": "25...Qe2",
          "eval": "-3.32"
        },
        {
          "fen": "5r1k/pQ4bp/6p1/2P4n/3R4/2P1B3/PP2qPKP/8 b - - 0 26",
          "uci": "b3b7",
          "label": "26.Qxb7",
          "eval": "-3.34"
        },
        {
          "fen": "5r1k/pQ5p/6p1/2P1b2n/3R4/2P1B3/PP2qPKP/8 w - - 1 27",
          "uci": "g7e5",
          "label": "26...Be5",
          "eval": "-0.20"
        },
        {
          "fen": "5r1k/p3Q2p/6p1/2P1b2n/3R4/2P1B3/PP2qPKP/8 b - - 2 27",
          "uci": "b7e7",
          "label": "27.Qe7",
          "eval": "-4.48"
        },
        {
          "fen": "5r1k/p3Q2p/6p1/2P1b2n/3R4/2P1Bq2/PP3PKP/8 w - - 3 28",
          "uci": "e2f3",
          "label": "27...Qf3+",
          "eval": "-4.50"
        },
        {
          "fen": "5r1k/p3Q2p/6p1/2P1b2n/3R4/2P1Bq2/PP3P1P/5K2 b - - 4 28",
          "uci": "g2f1",
          "label": "28.Kf1",
          "eval": "-4.65"
        }
      ],
      "eval": "+0.00"
    },
    {
      "id": "M8",
      "gameUrl": "https://www.chess.com/game/live/190640205344",
      "section": "middle",
      "title": "チェックを受けたキングの逃げ方",
      "hint": "黒キングはチェックを受けている。逃げた先から、d8のナイトを守れる？h8のルークとd8の間はふさがらない？",
      "explanation": "実戦の31...Kf8??では、キングがd8のナイトから離れるうえ、h8のルークとd8の間をふさいだ。31...Kf7ならh8のルークがd8を守り、32.Qxd8には32...Rxd8で取り返せる。",
      "meta": "2026-12-24　Chess.com 15+10　黒番　負け",
      "ratings": "自分 1698 ／ 相手 1666",
      "fen": "3nk2r/R2Qb1pp/5p2/2q1p3/8/8/P4PPP/3R2K1 b - - 7 31",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "d5d7",
        "label": "31.Qd7+"
      },
      "played": {
        "uci": "e8f8",
        "label": "31...Kf8",
        "mark": "??",
        "eval": "+8.74",
        "continuation": [
          {
            "uci": "d7d8",
            "label": "32.Qxd8+",
            "eval": "+8.76"
          },
          {
            "uci": "f8f7",
            "label": "32...Kf7",
            "eval": "+8.61"
          },
          {
            "uci": "a7e7",
            "label": "33.Rxe7+",
            "eval": "+8.54"
          },
          {
            "uci": "c5e7",
            "label": "33...Qxe7",
            "eval": "+8.56"
          }
        ],
        "afterEval": "+8.55"
      },
      "best": {
        "uci": "e8f7",
        "label": "31...Kf7",
        "eval": "+0.38",
        "line": [
          {
            "uci": "e8f7",
            "label": "31...Kf7",
            "eval": "+0.64"
          },
          {
            "uci": "a7c7",
            "label": "32.Rc7",
            "eval": "+0.83"
          },
          {
            "uci": "c5b4",
            "label": "32...Qb4",
            "eval": "+0.76"
          },
          {
            "uci": "d7d5",
            "label": "33.Qd5+",
            "eval": "+0.98"
          },
          {
            "uci": "f7g6",
            "label": "33...Kg6",
            "eval": "+0.61"
          },
          {
            "uci": "a2a4",
            "label": "34.a4",
            "eval": "+0.44"
          },
          {
            "uci": "d8f7",
            "label": "34...Nf7",
            "eval": "+0.37"
          }
        ]
      },
      "accepted": [
        {
          "uci": "e8f7",
          "label": "31...Kf7",
          "eval": "+0.38"
        }
      ],
      "history": [
        {
          "fen": "Q2nk2r/4bppp/8/R1q1p3/8/8/P4PPP/5RK1 b - - 2 26",
          "uci": "a7a5",
          "label": "26.Ra5",
          "eval": "+0.33"
        },
        {
          "fen": "Q2nk2r/2q1bppp/8/R3p3/8/8/P4PPP/5RK1 w - - 3 27",
          "uci": "c5c7",
          "label": "26...Qc7",
          "eval": "+1.10"
        },
        {
          "fen": "Q2nk2r/2q1bppp/8/R3p3/8/8/P4PPP/4R1K1 b - - 4 27",
          "uci": "f1e1",
          "label": "27.Re1",
          "eval": "+0.03"
        },
        {
          "fen": "Q2nk2r/2q1b1pp/5p2/R3p3/8/8/P4PPP/4R1K1 w - - 0 28",
          "uci": "f7f6",
          "label": "27...f6",
          "eval": "+0.18"
        },
        {
          "fen": "Q2nk2r/R1q1b1pp/5p2/4p3/8/8/P4PPP/4R1K1 b - - 1 28",
          "uci": "a5a7",
          "label": "28.Ra7",
          "eval": "-0.59"
        },
        {
          "fen": "Q2nk2r/R3b1pp/5p2/4p3/8/2q5/P4PPP/4R1K1 w - - 2 29",
          "uci": "c7c3",
          "label": "28...Qc3",
          "eval": "+1.23"
        },
        {
          "fen": "Q2nk2r/R3b1pp/5p2/4p3/8/2q5/P4PPP/3R2K1 b - - 3 29",
          "uci": "e1d1",
          "label": "29.Rd1",
          "eval": "+1.41"
        },
        {
          "fen": "Q2nk2r/R3b1pp/5p2/4p3/8/8/P1q2PPP/3R2K1 w - - 4 30",
          "uci": "c3c2",
          "label": "29...Qc2",
          "eval": "+1.76"
        },
        {
          "fen": "3nk2r/R3b1pp/5p2/3Qp3/8/8/P1q2PPP/3R2K1 b - - 5 30",
          "uci": "a8d5",
          "label": "30.Qd5",
          "eval": "+1.92"
        },
        {
          "fen": "3nk2r/R3b1pp/5p2/2qQp3/8/8/P4PPP/3R2K1 w - - 6 31",
          "uci": "c2c5",
          "label": "30...Qc5",
          "eval": "+7.32"
        }
      ],
      "eval": "+0.97"
    },
    {
      "id": "E1",
      "gameUrl": "https://www.chess.com/game/live/191016421962",
      "section": "pieceup",
      "title": "ビショップ1枚リードの終盤、チェックを受けたキング",
      "hint": "黒キングはチェックを受けている。前に出ると、ルーク同士の位置関係はどうなる？",
      "explanation": "実戦の48...Ke4??には49.Rc4+とチェックされ、50.Rxh4でh4のルークを失った。48...Kg6なら、ビショップを渡してもルークで白キングを攻める反撃があった。",
      "meta": "2026-12-28　Chess.com 15+10　黒番　負け",
      "ratings": "自分 1697 ／ 相手 1586",
      "fen": "5R2/6p1/p7/2R1bk1p/7r/1KP5/PP4r1/8 b - - 19 48",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "g8f8",
        "label": "48.Rf8+"
      },
      "played": {
        "uci": "f5e4",
        "label": "48...Ke4",
        "mark": "??",
        "eval": "+3.89",
        "continuation": [
          {
            "uci": "c5c4",
            "label": "49.Rc4+",
            "eval": "+2.53"
          },
          {
            "uci": "e4e3",
            "label": "49...Ke3",
            "eval": "+2.65"
          },
          {
            "uci": "c4h4",
            "label": "50.Rxh4",
            "eval": "+2.40"
          },
          {
            "uci": "g2g5",
            "label": "50...Rg5",
            "eval": "+2.66"
          }
        ],
        "afterEval": "+2.76"
      },
      "best": {
        "uci": "f5g6",
        "label": "48...Kg6",
        "eval": "-1.88",
        "line": [
          {
            "uci": "f5g6",
            "label": "48...Kg6",
            "eval": "-1.78"
          },
          {
            "uci": "c5e5",
            "label": "49.Rxe5",
            "eval": "-1.58"
          },
          {
            "uci": "h4h2",
            "label": "49...Rhh2",
            "eval": "-1.92"
          },
          {
            "uci": "c3c4",
            "label": "50.c4",
            "eval": "-1.74"
          },
          {
            "uci": "g2b2",
            "label": "50...Rxb2+",
            "eval": "-1.73"
          },
          {
            "uci": "b3c3",
            "label": "51.Kc3",
            "eval": "-1.45"
          },
          {
            "uci": "b2a2",
            "label": "51...Rxa2",
            "eval": "-1.70"
          }
        ]
      },
      "accepted": [
        {
          "uci": "f5g6",
          "label": "48...Kg6",
          "eval": "-1.88"
        }
      ],
      "history": [
        {
          "fen": "7R/2b3p1/p6k/4R2p/7r/1KP5/PP4r1/8 b - - 9 43",
          "uci": "b8h8",
          "label": "43.Rh8+",
          "eval": "-6.43"
        },
        {
          "fen": "7R/2b3p1/p5k1/4R2p/7r/1KP5/PP4r1/8 w - - 10 44",
          "uci": "h6g6",
          "label": "43...Kg6",
          "eval": "-6.19"
        },
        {
          "fen": "7R/2b3p1/p5k1/2R4p/7r/1KP5/PP4r1/8 b - - 11 44",
          "uci": "e5c5",
          "label": "44.Rc5",
          "eval": "-6.77"
        },
        {
          "fen": "7R/6p1/p5k1/2R4p/5b1r/1KP5/PP4r1/8 w - - 12 45",
          "uci": "c7f4",
          "label": "44...Bf4",
          "eval": "-7.02"
        },
        {
          "fen": "7R/6p1/p1R3k1/7p/5b1r/1KP5/PP4r1/8 b - - 13 45",
          "uci": "c5c6",
          "label": "45.Rc6+",
          "eval": "-7.18"
        },
        {
          "fen": "7R/6p1/p1R5/6kp/5b1r/1KP5/PP4r1/8 w - - 14 46",
          "uci": "g6g5",
          "label": "45...Kg5",
          "eval": "-6.84"
        },
        {
          "fen": "6R1/6p1/p1R5/6kp/5b1r/1KP5/PP4r1/8 b - - 15 46",
          "uci": "h8g8",
          "label": "46.Rg8",
          "eval": "-6.16"
        },
        {
          "fen": "6R1/6p1/p1R5/4b1kp/7r/1KP5/PP4r1/8 w - - 16 47",
          "uci": "f4e5",
          "label": "46...Be5",
          "eval": "-6.96"
        },
        {
          "fen": "6R1/6p1/p7/2R1b1kp/7r/1KP5/PP4r1/8 b - - 17 47",
          "uci": "c6c5",
          "label": "47.Rc5",
          "eval": "-6.70"
        },
        {
          "fen": "6R1/6p1/p7/2R1bk1p/7r/1KP5/PP4r1/8 w - - 18 48",
          "uci": "g5f5",
          "label": "47...Kf5",
          "eval": "-1.61"
        }
      ],
      "eval": "-1.55"
    },
    {
      "id": "E2",
      "gameUrl": "https://www.chess.com/game/live/190131828362",
      "section": "pieceup",
      "title": "クイーン対ルーク2枚とビショップ、チェックを受けたキング",
      "hint": "チェックをふさぐ手と、キングが逃げる手がある。ふさいだルークは、白キングに近づかれて大丈夫？",
      "explanation": "実戦の43...Rf7??でチェックをふさいだけど、44.Kg6 Kf8 45.Qxf7#となった。43...Kh7ならキングが逃げられた。",
      "meta": "2026-12-19　Chess.com 15+10　黒番　負け",
      "ratings": "自分 1676 ／ 相手 1686",
      "fen": "5rk1/4p1b1/3pQ3/2pP3K/2r2P2/6P1/8/8 b - - 5 43",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "f5e6",
        "label": "43.Qe6+"
      },
      "played": {
        "uci": "f8f7",
        "label": "43...Rf7",
        "mark": "??",
        "eval": "#4",
        "continuation": [
          {
            "uci": "h5g6",
            "label": "44.Kg6",
            "eval": "#3"
          },
          {
            "uci": "c4f4",
            "label": "44...Rxf4",
            "eval": "#3"
          },
          {
            "uci": "g3f4",
            "label": "45.gxf4",
            "eval": "#2"
          },
          {
            "uci": "g8h8",
            "label": "45...Kh8",
            "eval": "#2"
          }
        ],
        "afterEval": "#4"
      },
      "best": {
        "uci": "g8h7",
        "label": "43...Kh7",
        "eval": "-5.68",
        "line": [
          {
            "uci": "g8h7",
            "label": "43...Kh7",
            "eval": "-4.17"
          },
          {
            "uci": "e6e7",
            "label": "44.Qxe7",
            "eval": "-4.38"
          },
          {
            "uci": "f8f6",
            "label": "44...Rf6",
            "eval": "-4.26"
          },
          {
            "uci": "e7e1",
            "label": "45.Qe1",
            "eval": "-4.77"
          },
          {
            "uci": "c4c3",
            "label": "45...Rc3",
            "eval": "-4.46"
          },
          {
            "uci": "e1e4",
            "label": "46.Qe4+",
            "eval": "-4.17"
          },
          {
            "uci": "h7h8",
            "label": "46...Kh8",
            "eval": "-3.83"
          }
        ]
      },
      "accepted": [
        {
          "uci": "g8h7",
          "label": "43...Kh7",
          "eval": "-5.68"
        }
      ],
      "history": [
        {
          "fen": "4rk2/4p2Q/3p1b2/2pP4/2P2PK1/6P1/8/5r2 b - - 4 38",
          "uci": "f5h7",
          "label": "38.Qh7",
          "eval": "-3.04"
        },
        {
          "fen": "4rk2/4p2Q/3p1b2/2pP4/2P2PK1/6P1/8/2r5 w - - 5 39",
          "uci": "f1c1",
          "label": "38...Rc1",
          "eval": "-1.91"
        },
        {
          "fen": "4rk2/4p3/3p1b1Q/2pP4/2P2PK1/6P1/8/2r5 b - - 6 39",
          "uci": "h7h6",
          "label": "39.Qh6+",
          "eval": "-2.66"
        },
        {
          "fen": "4rk2/4p1b1/3p3Q/2pP4/2P2PK1/6P1/8/2r5 w - - 7 40",
          "uci": "f6g7",
          "label": "39...Bg7",
          "eval": "-2.87"
        },
        {
          "fen": "4rk2/4p1b1/3p2Q1/2pP4/2P2PK1/6P1/8/2r5 b - - 8 40",
          "uci": "h6g6",
          "label": "40.Qg6",
          "eval": "-3.82"
        },
        {
          "fen": "4rk2/4p1b1/3p2Q1/2pP4/2r2PK1/6P1/8/8 w - - 0 41",
          "uci": "c1c4",
          "label": "40...Rxc4",
          "eval": "-2.55"
        },
        {
          "fen": "4rk2/4p1b1/3p4/2pP1Q2/2r2PK1/6P1/8/8 b - - 1 41",
          "uci": "g6f5",
          "label": "41.Qf5+",
          "eval": "-2.45"
        },
        {
          "fen": "4r1k1/4p1b1/3p4/2pP1Q2/2r2PK1/6P1/8/8 w - - 2 42",
          "uci": "f8g8",
          "label": "41...Kg8",
          "eval": "-3.58"
        },
        {
          "fen": "4r1k1/4p1b1/3p4/2pP1Q1K/2r2P2/6P1/8/8 b - - 3 42",
          "uci": "g4h5",
          "label": "42.Kh5",
          "eval": "-4.15"
        },
        {
          "fen": "5rk1/4p1b1/3p4/2pP1Q1K/2r2P2/6P1/8/8 w - - 4 43",
          "uci": "e8f8",
          "label": "42...Rf8",
          "eval": "-4.06"
        }
      ],
      "eval": "-4.23"
    },
    {
      "id": "E3",
      "gameUrl": "https://www.chess.com/game/live/189926695362",
      "section": "pieceup",
      "title": "ビショップ1枚リードの終盤、キングが近づいてきた",
      "hint": "e5の白キングは、f5の黒ビショップに当たっている。黒キングを動かすと、ビショップはどうなる？",
      "explanation": "44.Ke5でf5の黒ビショップに当たっていたのに、実戦の44...Kg6??でキングが離れた。45.h5+のあとビショップを取られた。44...Bg4などでビショップを逃がせば、リードを保てた。",
      "meta": "2026-12-17　Chess.com 15+10　黒番　負け",
      "ratings": "自分 1670 ／ 相手 1683",
      "fen": "8/p4k2/1p6/1p2Kb2/5P1P/P5P1/8/8 b - - 1 44",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "d4e5",
        "label": "44.Ke5"
      },
      "played": {
        "uci": "f7g6",
        "label": "44...Kg6",
        "mark": "??",
        "eval": "+5.76",
        "continuation": [
          {
            "uci": "h4h5",
            "label": "45.h5+",
            "eval": "+4.53"
          },
          {
            "uci": "g6h6",
            "label": "45...Kh6",
            "eval": "+4.45"
          },
          {
            "uci": "e5f5",
            "label": "46.Kxf5",
            "eval": "+4.56"
          },
          {
            "uci": "a7a5",
            "label": "46...a5",
            "eval": "+5.00"
          }
        ],
        "afterEval": "+4.29"
      },
      "best": {
        "uci": "a7a5",
        "label": "44...a5",
        "eval": "-6.36",
        "line": [
          {
            "uci": "a7a5",
            "label": "44...a5",
            "eval": "-4.71"
          },
          {
            "uci": "e5d4",
            "label": "45.Kd4",
            "eval": "-4.57"
          },
          {
            "uci": "f7e6",
            "label": "45...Ke6",
            "eval": "-4.97"
          },
          {
            "uci": "h4h5",
            "label": "46.h5",
            "eval": "-5.42"
          },
          {
            "uci": "e6f7",
            "label": "46...Kf7",
            "eval": "-4.88"
          },
          {
            "uci": "d4e5",
            "label": "47.Ke5",
            "eval": "-4.92"
          },
          {
            "uci": "f5g4",
            "label": "47...Bg4",
            "eval": "-5.69"
          }
        ]
      },
      "accepted": [
        {
          "uci": "a7a5",
          "label": "44...a5",
          "eval": "-6.36"
        },
        {
          "uci": "f5h3",
          "label": "44...Bh3",
          "eval": "-6.36"
        },
        {
          "uci": "f5d3",
          "label": "44...Bd3",
          "eval": "-6.36"
        },
        {
          "uci": "f5g4",
          "label": "44...Bg4",
          "eval": "-6.36"
        },
        {
          "uci": "f5g6",
          "label": "44...Bg6",
          "eval": "-6.36"
        },
        {
          "uci": "f5c2",
          "label": "44...Bc2",
          "eval": "-6.32"
        }
      ],
      "history": [
        {
          "fen": "4Qk2/pp6/2b5/1p6/4P2P/P5P1/5P2/6K1 b - - 0 39",
          "uci": "c8e8",
          "label": "39.Qxe8+",
          "eval": "-4.55"
        },
        {
          "fen": "4k3/pp6/2b5/1p6/4P2P/P5P1/5P2/6K1 w - - 0 40",
          "uci": "f8e8",
          "label": "39...Kxe8",
          "eval": "-4.51"
        },
        {
          "fen": "4k3/pp6/2b5/1p6/4PP1P/P5P1/8/6K1 b - - 0 40",
          "uci": "f2f4",
          "label": "40.f4",
          "eval": "-4.81"
        },
        {
          "fen": "4k3/pp6/8/1p6/4bP1P/P5P1/8/6K1 w - - 0 41",
          "uci": "c6e4",
          "label": "40...Bxe4",
          "eval": "-4.80"
        },
        {
          "fen": "4k3/pp6/8/1p6/4bP1P/P5P1/5K2/8 b - - 1 41",
          "uci": "g1f2",
          "label": "41.Kf2",
          "eval": "-4.47"
        },
        {
          "fen": "8/pp3k2/8/1p6/4bP1P/P5P1/5K2/8 w - - 2 42",
          "uci": "e8f7",
          "label": "41...Kf7",
          "eval": "-4.79"
        },
        {
          "fen": "8/pp3k2/8/1p6/4bP1P/P3K1P1/8/8 b - - 3 42",
          "uci": "f2e3",
          "label": "42.Ke3",
          "eval": "-4.38"
        },
        {
          "fen": "8/pp3k2/8/1p3b2/5P1P/P3K1P1/8/8 w - - 4 43",
          "uci": "e4f5",
          "label": "42...Bf5",
          "eval": "-4.64"
        },
        {
          "fen": "8/pp3k2/8/1p3b2/3K1P1P/P5P1/8/8 b - - 5 43",
          "uci": "e3d4",
          "label": "43.Kd4",
          "eval": "-4.42"
        },
        {
          "fen": "8/p4k2/1p6/1p3b2/3K1P1P/P5P1/8/8 w - - 0 44",
          "uci": "b7b6",
          "label": "43...b6",
          "eval": "-4.79"
        }
      ],
      "eval": "-4.71"
    },
    {
      "id": "D1",
      "gameUrl": "https://www.chess.com/game/live/189784914198",
      "section": "castle",
      "title": "キングを安全にする手は？",
      "hint": "f列が開いていて、黒キングはまだ真ん中にいる。キングを動かす手と、キャスリングを比べてみよう。",
      "explanation": "実戦の14...Kf7??でキャスリングの権利を失い、15.Qf4+から攻められて詰みになった。14...O-Oならキングがg8に入り、ルークもf8に出られた。",
      "meta": "2026-12-16　Chess.com 15+10　黒番　負け",
      "ratings": "自分 1682 ／ 相手 1720",
      "fen": "r1b1k2r/pp1n2p1/2p1p2p/8/2B1P1nB/q1P5/P1PQ2PP/1K1R2NR b kq - 2 14",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "c1b1",
        "label": "14.Kb1"
      },
      "played": {
        "uci": "e8f7",
        "label": "14...Kf7",
        "mark": "??",
        "eval": "+7.21",
        "continuation": [
          {
            "uci": "d2f4",
            "label": "15.Qf4+",
            "eval": "+5.94"
          },
          {
            "uci": "g4f6",
            "label": "15...Ngf6",
            "eval": "+6.54"
          },
          {
            "uci": "e4e5",
            "label": "16.e5",
            "eval": "+6.51"
          },
          {
            "uci": "b7b5",
            "label": "16...b5",
            "eval": "+6.63"
          }
        ],
        "afterEval": "+5.94"
      },
      "best": {
        "uci": "e8g8",
        "label": "14...O-O",
        "eval": "+0.85",
        "line": [
          {
            "uci": "e8g8",
            "label": "14...O-O",
            "eval": "+0.55"
          },
          {
            "uci": "g1f3",
            "label": "15.Nf3",
            "eval": "+0.41"
          },
          {
            "uci": "a7a5",
            "label": "15...a5",
            "eval": "+0.59"
          },
          {
            "uci": "c4e6",
            "label": "16.Bxe6+",
            "eval": "+0.72"
          },
          {
            "uci": "g8h8",
            "label": "16...Kh8",
            "eval": "+0.53"
          },
          {
            "uci": "d2c1",
            "label": "17.Qc1",
            "eval": "+0.66"
          },
          {
            "uci": "a3c1",
            "label": "17...Qxc1+",
            "eval": "+0.76"
          }
        ]
      },
      "accepted": [
        {
          "uci": "e8g8",
          "label": "14...O-O",
          "eval": "+0.85"
        }
      ],
      "history": [
        {
          "fen": "r1b1kb1r/pp1n1pp1/2p2n1p/q3P3/4P2B/2N5/PPPQ2PP/R3KBNR b KQkq - 0 9",
          "uci": "d4e5",
          "label": "9.dxe5",
          "eval": "-0.71"
        },
        {
          "fen": "r1b1kb1r/pp1n1pp1/2p4p/q3P3/4P1nB/2N5/PPPQ2PP/R3KBNR w KQkq - 1 10",
          "uci": "f6g4",
          "label": "9...Ng4",
          "eval": "+0.71"
        },
        {
          "fen": "r1b1kb1r/pp1n1pp1/2p1P2p/q7/4P1nB/2N5/PPPQ2PP/R3KBNR b KQkq - 0 10",
          "uci": "e5e6",
          "label": "10.e6",
          "eval": "+0.54"
        },
        {
          "fen": "r1b1kb1r/pp1n2p1/2p1p2p/q7/4P1nB/2N5/PPPQ2PP/R3KBNR w KQkq - 0 11",
          "uci": "f7e6",
          "label": "10...fxe6",
          "eval": "+0.45"
        },
        {
          "fen": "r1b1kb1r/pp1n2p1/2p1p2p/q7/4P1nB/2N5/PPPQ2PP/2KR1BNR b kq - 1 11",
          "uci": "e1c1",
          "label": "11.O-O-O",
          "eval": "+0.52"
        },
        {
          "fen": "r1b1k2r/pp1n2p1/2p1p2p/q7/1b2P1nB/2N5/PPPQ2PP/2KR1BNR w kq - 2 12",
          "uci": "f8b4",
          "label": "11...Bb4",
          "eval": "+0.41"
        },
        {
          "fen": "r1b1k2r/pp1n2p1/2p1p2p/q7/1bB1P1nB/2N5/PPPQ2PP/2KR2NR b kq - 3 12",
          "uci": "f1c4",
          "label": "12.Bc4",
          "eval": "+0.42"
        },
        {
          "fen": "r1b1k2r/pp1n2p1/2p1p2p/q7/2B1P1nB/2b5/PPPQ2PP/2KR2NR w kq - 0 13",
          "uci": "b4c3",
          "label": "12...Bxc3",
          "eval": "+0.38"
        },
        {
          "fen": "r1b1k2r/pp1n2p1/2p1p2p/q7/2B1P1nB/2P5/P1PQ2PP/2KR2NR b kq - 0 13",
          "uci": "b2c3",
          "label": "13.bxc3",
          "eval": "+0.24"
        },
        {
          "fen": "r1b1k2r/pp1n2p1/2p1p2p/8/2B1P1nB/q1P5/P1PQ2PP/2KR2NR w kq - 1 14",
          "uci": "a5a3",
          "label": "13...Qa3+",
          "eval": "+0.69"
        }
      ],
      "eval": "+0.59"
    },
    {
      "id": "D2",
      "gameUrl": "https://www.chess.com/game/live/188922755904",
      "section": "castle",
      "title": "キャスリングする？ポーンを突く？",
      "hint": "黒キングはまだe8にいる。c6のポーンを突くと、c6のマスと斜めの線はどうなる？",
      "explanation": "実戦の14...c5?のあと、16.Bb5+のチェックを受けた。14...O-Oならキングを安全にできた。最善は14...bxc3で、こちらも正解。",
      "meta": "2026-12-07　Chess.com 15+10　黒番　負け",
      "ratings": "自分 1736 ／ 相手 1686",
      "fen": "rn2k2r/2q1bppp/2p2n2/p3p2b/Pp2P3/2PB1N1P/NP1B1PP1/R2QR1K1 b kq - 0 14",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "c2c3",
        "label": "14.c3"
      },
      "played": {
        "uci": "c6c5",
        "label": "14...c5",
        "mark": "?",
        "eval": "+1.95",
        "continuation": [
          {
            "uci": "g2g4",
            "label": "15.g4",
            "eval": "+1.60"
          },
          {
            "uci": "c5c4",
            "label": "15...c4",
            "eval": "+1.56"
          },
          {
            "uci": "d3f1",
            "label": "16.Bf1",
            "eval": "+2.15"
          },
          {
            "uci": "f6g4",
            "label": "16...Nxg4",
            "eval": "+1.22"
          }
        ],
        "afterEval": "+1.58"
      },
      "best": {
        "uci": "b4c3",
        "label": "14...bxc3",
        "eval": "+0.55",
        "line": [
          {
            "uci": "b4c3",
            "label": "14...bxc3",
            "eval": "+0.48"
          },
          {
            "uci": "d2c3",
            "label": "15.Bxc3",
            "eval": "+0.48"
          },
          {
            "uci": "b8d7",
            "label": "15...Nbd7",
            "eval": "+0.47"
          },
          {
            "uci": "a2c1",
            "label": "16.Nc1",
            "eval": "+0.58"
          },
          {
            "uci": "e8g8",
            "label": "16...O-O",
            "eval": "+0.46"
          },
          {
            "uci": "d3c4",
            "label": "17.Bc4",
            "eval": "+0.36"
          },
          {
            "uci": "h7h6",
            "label": "17...h6",
            "eval": "+0.45"
          }
        ]
      },
      "accepted": [
        {
          "uci": "b4c3",
          "label": "14...bxc3",
          "eval": "+0.55"
        },
        {
          "uci": "e8g8",
          "label": "14...O-O",
          "eval": "+0.65"
        }
      ],
      "history": [
        {
          "fen": "rn2kb1r/p1q2ppp/2pp1n2/1p2P3/4P1b1/2NB1N2/PPPB1PPP/R2Q1RK1 b kq - 0 9",
          "uci": "d4e5",
          "label": "9.dxe5",
          "eval": "+0.68"
        },
        {
          "fen": "rn2kb1r/p1q2ppp/2p2n2/1p2p3/4P1b1/2NB1N2/PPPB1PPP/R2Q1RK1 w kq - 0 10",
          "uci": "d6e5",
          "label": "9...dxe5",
          "eval": "+0.76"
        },
        {
          "fen": "rn2kb1r/p1q2ppp/2p2n2/1p2p3/4P1b1/2NB1N1P/PPPB1PP1/R2Q1RK1 b kq - 0 10",
          "uci": "h2h3",
          "label": "10.h3",
          "eval": "+0.75"
        },
        {
          "fen": "rn2kb1r/p1q2ppp/2p2n2/1p2p2b/4P3/2NB1N1P/PPPB1PP1/R2Q1RK1 w kq - 1 11",
          "uci": "g4h5",
          "label": "10...Bh5",
          "eval": "+0.36"
        },
        {
          "fen": "rn2kb1r/p1q2ppp/2p2n2/1p2p2b/4P3/2NB1N1P/PPPB1PP1/R2QR1K1 b kq - 2 11",
          "uci": "f1e1",
          "label": "11.Re1",
          "eval": "+0.37"
        },
        {
          "fen": "rn2k2r/p1q1bppp/2p2n2/1p2p2b/4P3/2NB1N1P/PPPB1PP1/R2QR1K1 w kq - 3 12",
          "uci": "f8e7",
          "label": "11...Be7",
          "eval": "+0.50"
        },
        {
          "fen": "rn2k2r/p1q1bppp/2p2n2/1p2p2b/P3P3/2NB1N1P/1PPB1PP1/R2QR1K1 b kq - 0 12",
          "uci": "a2a4",
          "label": "12.a4",
          "eval": "+0.52"
        },
        {
          "fen": "rn2k2r/p1q1bppp/2p2n2/4p2b/Pp2P3/2NB1N1P/1PPB1PP1/R2QR1K1 w kq - 0 13",
          "uci": "b5b4",
          "label": "12...b4",
          "eval": "+0.44"
        },
        {
          "fen": "rn2k2r/p1q1bppp/2p2n2/4p2b/Pp2P3/3B1N1P/NPPB1PP1/R2QR1K1 b kq - 1 13",
          "uci": "c3a2",
          "label": "13.Na2",
          "eval": "+0.61"
        },
        {
          "fen": "rn2k2r/2q1bppp/2p2n2/p3p2b/Pp2P3/3B1N1P/NPPB1PP1/R2QR1K1 w kq - 0 14",
          "uci": "a7a5",
          "label": "13...a5",
          "eval": "+0.47"
        }
      ],
      "eval": "+0.49"
    },
    {
      "id": "G1",
      "gameUrl": "https://www.chess.com/game/live/189681749502",
      "section": "endgame",
      "title": "当たっているクイーンをどうする？",
      "hint": "d4の白クイーンに、g7の黒ビショップが当たっている。クイーンを逃がす手や、斜めの利きをさえぎる手を比べてみよう。",
      "explanation": "実戦の35.g4??は、g7の黒ビショップに当たっているd4のクイーンを放置した手で、35...Bxd4+とチェックでクイーンを取られた。35.Qd8ならクイーン交換を持ちかけられ、35.e5ならポーンでビショップの斜めの利きをさえぎれた。",
      "meta": "2026-12-15　Chess.com 10分　白番　負け",
      "ratings": "自分 1732 ／ 相手 1802",
      "fen": "8/4q1bp/6pk/1P6/1n1QPP2/7P/P5P1/3R2K1 w - - 1 35",
      "sideToMove": "white",
      "orientation": "white",
      "prevMove": {
        "uci": "g5h6",
        "label": "34...Kh6"
      },
      "played": {
        "uci": "g2g4",
        "label": "35.g4",
        "mark": "??",
        "eval": "-11.78",
        "continuation": [
          {
            "uci": "g7d4",
            "label": "35...Bxd4+",
            "eval": "-9.69"
          },
          {
            "uci": "d1d4",
            "label": "36.Rxd4",
            "eval": "-9.57"
          },
          {
            "uci": "e7c5",
            "label": "36...Qc5",
            "eval": "-10.52"
          },
          {
            "uci": "g1f1",
            "label": "37.Kf1",
            "eval": "-10.40"
          }
        ],
        "afterEval": "-10.08"
      },
      "best": {
        "uci": "d4d8",
        "label": "35.Qd8",
        "eval": "+7.48",
        "line": [
          {
            "uci": "d4d8",
            "label": "35.Qd8",
            "eval": "+6.61"
          },
          {
            "uci": "e7d8",
            "label": "35...Qxd8",
            "eval": "+6.34"
          },
          {
            "uci": "d1d8",
            "label": "36.Rxd8",
            "eval": "+6.12"
          },
          {
            "uci": "g7b2",
            "label": "36...Bb2",
            "eval": "+6.34"
          },
          {
            "uci": "e4e5",
            "label": "37.e5",
            "eval": "+6.36"
          },
          {
            "uci": "g6g5",
            "label": "37...g5",
            "eval": "+7.17"
          },
          {
            "uci": "d8d6",
            "label": "38.Rd6+",
            "eval": "+6.01"
          }
        ]
      },
      "accepted": [
        {
          "uci": "d4d8",
          "label": "35.Qd8",
          "eval": "+7.48"
        },
        {
          "uci": "e4e5",
          "label": "35.e5",
          "eval": "+7.39"
        },
        {
          "uci": "d4f2",
          "label": "35.Qf2",
          "eval": "+7.37"
        },
        {
          "uci": "d4c4",
          "label": "35.Qc4",
          "eval": "+7.20"
        }
      ],
      "history": [
        {
          "fen": "2Q1qk2/6bp/6p1/1P6/1n1pP3/7P/P4PP1/3R2K1 w - - 2 30",
          "uci": "f7e8",
          "label": "29...Qe8",
          "eval": "+7.30"
        },
        {
          "fen": "4qk2/6bp/6p1/1PQ5/1n1pP3/7P/P4PP1/3R2K1 b - - 3 30",
          "uci": "c8c5",
          "label": "30.Qc5+",
          "eval": "+7.41"
        },
        {
          "fen": "5k2/4q1bp/6p1/1PQ5/1n1pP3/7P/P4PP1/3R2K1 w - - 4 31",
          "uci": "e8e7",
          "label": "30...Qe7",
          "eval": "+7.24"
        },
        {
          "fen": "2Q2k2/4q1bp/6p1/1P6/1n1pP3/7P/P4PP1/3R2K1 b - - 5 31",
          "uci": "c5c8",
          "label": "31.Qc8+",
          "eval": "+7.34"
        },
        {
          "fen": "2Q5/4qkbp/6p1/1P6/1n1pP3/7P/P4PP1/3R2K1 w - - 6 32",
          "uci": "f8f7",
          "label": "31...Kf7",
          "eval": "+7.15"
        },
        {
          "fen": "8/4qkbp/6p1/1P6/1nQpP3/7P/P4PP1/3R2K1 b - - 7 32",
          "uci": "c8c4",
          "label": "32.Qc4+",
          "eval": "+7.27"
        },
        {
          "fen": "8/4q1bp/5kp1/1P6/1nQpP3/7P/P4PP1/3R2K1 w - - 8 33",
          "uci": "f7f6",
          "label": "32...Kf6",
          "eval": "+7.96"
        },
        {
          "fen": "8/4q1bp/5kp1/1P6/1n1QP3/7P/P4PP1/3R2K1 b - - 0 33",
          "uci": "c4d4",
          "label": "33.Qxd4+",
          "eval": "+8.23"
        },
        {
          "fen": "8/4q1bp/6p1/1P4k1/1n1QP3/7P/P4PP1/3R2K1 w - - 1 34",
          "uci": "f6g5",
          "label": "33...Kg5",
          "eval": "+8.17"
        },
        {
          "fen": "8/4q1bp/6p1/1P4k1/1n1QPP2/7P/P5P1/3R2K1 b - - 0 34",
          "uci": "f2f4",
          "label": "34.f4+",
          "eval": "+6.54"
        }
      ],
      "eval": "+6.49"
    },
    {
      "id": "G2",
      "gameUrl": "https://www.chess.com/game/live/189667457650",
      "section": "endgame",
      "title": "ポーンだけの終盤、どちらのポーンを突く？",
      "hint": "キングとポーンだけの終盤。黒がポーンを突くと、白がポーンを突いて返す余裕ができる。突かずに済む手はない？",
      "explanation": "実戦の48...f6??のあと、49.h4から白がキング側のポーンを突いて主導権をにぎり、形勢が逆転した。48...g6なら黒のほうが待ち手として使えて、黒キングがc5のポーンを取りに行けた。",
      "meta": "2026-12-15　Chess.com 15+10　黒番　負け",
      "ratings": "自分 1740 ／ 相手 1718",
      "fen": "8/5pp1/2k5/2Pp4/p2K4/P5PP/8/8 b - - 0 48",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "g2g3",
        "label": "48.g3"
      },
      "played": {
        "uci": "f7f6",
        "label": "48...f6",
        "mark": "??",
        "eval": "+10.34",
        "continuation": [
          {
            "uci": "h3h4",
            "label": "49.h4",
            "eval": "+6.52"
          },
          {
            "uci": "c6d7",
            "label": "49...Kd7",
            "eval": "+8.04"
          },
          {
            "uci": "d4d5",
            "label": "50.Kxd5",
            "eval": "+7.53"
          },
          {
            "uci": "g7g6",
            "label": "50...g6",
            "eval": "+8.05"
          }
        ],
        "afterEval": "+5.92"
      },
      "best": {
        "uci": "g7g6",
        "label": "48...g6",
        "eval": "-8.19",
        "line": [
          {
            "uci": "g7g6",
            "label": "48...g6",
            "eval": "-7.12"
          },
          {
            "uci": "h3h4",
            "label": "49.h4",
            "eval": "-6.41"
          },
          {
            "uci": "f7f5",
            "label": "49...f5",
            "eval": "-8.51"
          },
          {
            "uci": "d4e5",
            "label": "50.Ke5",
            "eval": "-6.19"
          },
          {
            "uci": "c6c5",
            "label": "50...Kxc5",
            "eval": "-7.90"
          },
          {
            "uci": "e5f6",
            "label": "51.Kf6",
            "eval": "-8.01"
          },
          {
            "uci": "d5d4",
            "label": "51...d4",
            "eval": "-8.34"
          }
        ]
      },
      "accepted": [
        {
          "uci": "g7g6",
          "label": "48...g6",
          "eval": "-8.19"
        }
      ],
      "history": [
        {
          "fen": "5k2/5pp1/3p4/r7/p1RP4/P2K3P/6P1/8 b - - 5 43",
          "uci": "e2d3",
          "label": "43.Kd3",
          "eval": "+0.00"
        },
        {
          "fen": "8/4kpp1/3p4/r7/p1RP4/P2K3P/6P1/8 w - - 6 44",
          "uci": "f8e7",
          "label": "43...Ke7",
          "eval": "+0.00"
        },
        {
          "fen": "8/4kpp1/3p4/r7/p1RP4/P1K4P/6P1/8 b - - 7 44",
          "uci": "d3c3",
          "label": "44.Kc3",
          "eval": "-0.01"
        },
        {
          "fen": "8/4kpp1/8/r2p4/p1RP4/P1K4P/6P1/8 w - - 0 45",
          "uci": "d6d5",
          "label": "44...d5",
          "eval": "+0.48"
        },
        {
          "fen": "8/4kpp1/8/r1Rp4/p2P4/P1K4P/6P1/8 b - - 1 45",
          "uci": "c4c5",
          "label": "45.Rc5",
          "eval": "+0.09"
        },
        {
          "fen": "8/4kpp1/8/2rp4/p2P4/P1K4P/6P1/8 w - - 0 46",
          "uci": "a5c5",
          "label": "45...Rxc5+",
          "eval": "+3.44"
        },
        {
          "fen": "8/4kpp1/8/2Pp4/p7/P1K4P/6P1/8 b - - 0 46",
          "uci": "d4c5",
          "label": "46.dxc5",
          "eval": "+4.38"
        },
        {
          "fen": "8/3k1pp1/8/2Pp4/p7/P1K4P/6P1/8 w - - 1 47",
          "uci": "e7d7",
          "label": "46...Kd7",
          "eval": "+4.67"
        },
        {
          "fen": "8/3k1pp1/8/2Pp4/p2K4/P6P/6P1/8 b - - 2 47",
          "uci": "c3d4",
          "label": "47.Kd4",
          "eval": "-0.35"
        },
        {
          "fen": "8/5pp1/2k5/2Pp4/p2K4/P6P/6P1/8 w - - 3 48",
          "uci": "d7c6",
          "label": "47...Kc6",
          "eval": "-0.26"
        }
      ],
      "eval": "-5.88"
    },
    {
      "id": "G3",
      "gameUrl": "https://www.chess.com/game/live/189872946782",
      "section": "endgame",
      "title": "c2に入り込んだナイトと、a1のルーク",
      "hint": "c2の黒ナイトが、a1の白ルークを狙っている。a1のルークを守っている駒はある？",
      "explanation": "a1の白ルークは守られていない駒で、c2の黒ナイトに狙われていた。実戦の19.Bd2??はルークを放置した手で、19...Nxa1とただ取りされた。19.Ra2ならルークを逃がしながら、c2のナイトに当てられた。",
      "meta": "2026-12-17　Chess.com 15+10　白番　負け",
      "ratings": "自分 1685 ／ 相手 1637",
      "fen": "2kr4/1pp2ppp/p7/3n4/8/P1N1P3/1Pn1KPPP/R1B5 w - - 4 19",
      "sideToMove": "white",
      "orientation": "white",
      "prevMove": {
        "uci": "e7d5",
        "label": "18...Nd5"
      },
      "played": {
        "uci": "c1d2",
        "label": "19.Bd2",
        "mark": "??",
        "eval": "-7.34",
        "continuation": [
          {
            "uci": "c2a1",
            "label": "19...Nxa1",
            "eval": "-7.38"
          },
          {
            "uci": "c3d5",
            "label": "20.Nxd5",
            "eval": "-7.21"
          },
          {
            "uci": "d8d5",
            "label": "20...Rxd5",
            "eval": "-7.24"
          },
          {
            "uci": "g2g4",
            "label": "21.g4",
            "eval": "-7.00"
          }
        ],
        "afterEval": "-7.57"
      },
      "best": {
        "uci": "a1a2",
        "label": "19.Ra2",
        "eval": "+5.30",
        "line": [
          {
            "uci": "a1a2",
            "label": "19.Ra2",
            "eval": "+5.27"
          },
          {
            "uci": "a6a5",
            "label": "19...a5",
            "eval": "+5.28"
          },
          {
            "uci": "c3d5",
            "label": "20.Nxd5",
            "eval": "+5.36"
          },
          {
            "uci": "d8d5",
            "label": "20...Rxd5",
            "eval": "+5.22"
          },
          {
            "uci": "b2b3",
            "label": "21.b3",
            "eval": "+5.07"
          },
          {
            "uci": "d5c5",
            "label": "21...Rc5",
            "eval": "+5.15"
          },
          {
            "uci": "c1d2",
            "label": "22.Bd2",
            "eval": "+5.22"
          }
        ]
      },
      "accepted": [
        {
          "uci": "a1a2",
          "label": "19.Ra2",
          "eval": "+5.30"
        }
      ],
      "history": [
        {
          "fen": "2k3nr/1pp2ppp/p1n5/8/8/2N1P3/PPP2PPP/R1Br2K1 w - - 0 14",
          "uci": "d6d1",
          "label": "13...Rxd1+",
          "eval": "+1.98"
        },
        {
          "fen": "2k3nr/1pp2ppp/p1n5/8/8/4P3/PPP2PPP/R1BN2K1 b - - 0 14",
          "uci": "c3d1",
          "label": "14.Nxd1",
          "eval": "+2.06"
        },
        {
          "fen": "2k4r/1pp1nppp/p1n5/8/8/4P3/PPP2PPP/R1BN2K1 w - - 1 15",
          "uci": "g8e7",
          "label": "14...Nge7",
          "eval": "+2.06"
        },
        {
          "fen": "2k4r/1pp1nppp/p1n5/8/8/2N1P3/PPP2PPP/R1B3K1 b - - 2 15",
          "uci": "d1c3",
          "label": "15.Nc3",
          "eval": "+0.12"
        },
        {
          "fen": "2k4r/1pp1nppp/p7/8/1n6/2N1P3/PPP2PPP/R1B3K1 w - - 3 16",
          "uci": "c6b4",
          "label": "15...Nb4",
          "eval": "+0.17"
        },
        {
          "fen": "2k4r/1pp1nppp/p7/8/1n6/P1N1P3/1PP2PPP/R1B3K1 b - - 0 16",
          "uci": "a2a3",
          "label": "16.a3",
          "eval": "+0.12"
        },
        {
          "fen": "2k4r/1pp1nppp/p7/8/8/P1N1P3/1Pn2PPP/R1B3K1 w - - 0 17",
          "uci": "b4c2",
          "label": "16...Nxc2",
          "eval": "+0.12"
        },
        {
          "fen": "2k4r/1pp1nppp/p7/8/8/P1N1P3/1Pn2PPP/R1B2K2 b - - 1 17",
          "uci": "g1f1",
          "label": "17.Kf1",
          "eval": "-7.59"
        },
        {
          "fen": "2kr4/1pp1nppp/p7/8/8/P1N1P3/1Pn2PPP/R1B2K2 w - - 2 18",
          "uci": "h8d8",
          "label": "17...Rd8",
          "eval": "+1.29"
        },
        {
          "fen": "2kr4/1pp1nppp/p7/8/8/P1N1P3/1Pn1KPPP/R1B5 b - - 3 18",
          "uci": "f1e2",
          "label": "18.Ke2",
          "eval": "-7.65"
        }
      ],
      "eval": "+5.16"
    },
    {
      "id": "G4",
      "gameUrl": "https://www.chess.com/game/live/189699249220",
      "section": "endgame",
      "title": "ルーク2枚のリード、キングはどこへ？",
      "hint": "黒はルーク2枚でリードしている。キングを動かすなら、f7の白ルークにh列でチェックされる位置に入らないようにしよう。",
      "explanation": "実戦の45...Kh4??でキングがh列に入り、46.Rh7+のチェックを許した。キングがh列からどくと、47.Rxh1でh1のルークを取られる。45...g5ならこのチェックを受けずに済んだ。",
      "meta": "2026-12-15　Chess.com 10分　黒番　負け",
      "ratings": "自分 1714 ／ 相手 1710",
      "fen": "8/5R2/p5p1/8/3P2r1/1P2P1k1/PKP5/7r b - - 0 45",
      "sideToMove": "black",
      "orientation": "black",
      "prevMove": {
        "uci": "d2d4",
        "label": "45.d4"
      },
      "played": {
        "uci": "g3h4",
        "label": "45...Kh4",
        "mark": "??",
        "eval": "+6.34",
        "continuation": [
          {
            "uci": "f7h7",
            "label": "46.Rh7+",
            "eval": "+6.52"
          },
          {
            "uci": "h4g5",
            "label": "46...Kg5",
            "eval": "+6.29"
          },
          {
            "uci": "h7h1",
            "label": "47.Rxh1",
            "eval": "+6.07"
          },
          {
            "uci": "g5f6",
            "label": "47...Kf6",
            "eval": "+6.08"
          }
        ],
        "afterEval": "+6.44"
      },
      "best": {
        "uci": "g6g5",
        "label": "45...g5",
        "eval": "-5.47",
        "line": [
          {
            "uci": "g6g5",
            "label": "45...g5",
            "eval": "-4.49"
          },
          {
            "uci": "d4d5",
            "label": "46.d5",
            "eval": "-4.44"
          },
          {
            "uci": "g4e4",
            "label": "46...Re4",
            "eval": "-4.68"
          },
          {
            "uci": "d5d6",
            "label": "47.d6",
            "eval": "-5.43"
          },
          {
            "uci": "e4e6",
            "label": "47...Re6",
            "eval": "-4.56"
          },
          {
            "uci": "f7f5",
            "label": "48.Rf5",
            "eval": "-4.46"
          },
          {
            "uci": "e6d6",
            "label": "48...Rxd6",
            "eval": "-4.63"
          }
        ]
      },
      "accepted": [
        {
          "uci": "g6g5",
          "label": "45...g5",
          "eval": "-5.47"
        },
        {
          "uci": "g4e4",
          "label": "45...Re4",
          "eval": "-5.27"
        },
        {
          "uci": "h1h2",
          "label": "45...Rh2",
          "eval": "-5.19"
        }
      ],
      "history": [
        {
          "fen": "7r/2p1RR2/p5p1/7p/6r1/1P2P1k1/PKPP4/8 b - - 0 40",
          "uci": "e5e7",
          "label": "40.Rexe7",
          "eval": "-4.66"
        },
        {
          "fen": "7r/2p1RR2/p5p1/8/6rp/1P2P1k1/PKPP4/8 w - - 0 41",
          "uci": "h5h4",
          "label": "40...h4",
          "eval": "-4.41"
        },
        {
          "fen": "7r/2R2R2/p5p1/8/6rp/1P2P1k1/PKPP4/8 b - - 0 41",
          "uci": "e7c7",
          "label": "41.Rxc7",
          "eval": "-5.11"
        },
        {
          "fen": "7r/2R2R2/p5p1/8/6r1/1P2P1kp/PKPP4/8 w - - 0 42",
          "uci": "h4h3",
          "label": "41...h3",
          "eval": "-4.95"
        },
        {
          "fen": "7r/2R5/p5p1/8/6r1/1P2P1kp/PKPP4/5R2 b - - 1 42",
          "uci": "f7f1",
          "label": "42.Rf1",
          "eval": "-5.39"
        },
        {
          "fen": "7r/2R5/p5p1/8/6r1/1P2P1k1/PKPP3p/5R2 w - - 0 43",
          "uci": "h3h2",
          "label": "42...h2",
          "eval": "-5.38"
        },
        {
          "fen": "7r/5R2/p5p1/8/6r1/1P2P1k1/PKPP3p/5R2 b - - 1 43",
          "uci": "c7f7",
          "label": "43.Rcf7",
          "eval": "-6.32"
        },
        {
          "fen": "7r/5R2/p5p1/8/6r1/1P2P1k1/PKPP4/5R1q w - - 0 44",
          "uci": "h2h1q",
          "label": "43...h1=Q",
          "eval": "-4.91"
        },
        {
          "fen": "7r/5R2/p5p1/8/6r1/1P2P1k1/PKPP4/7R b - - 0 44",
          "uci": "f1h1",
          "label": "44.Rxh1",
          "eval": "-4.20"
        },
        {
          "fen": "8/5R2/p5p1/8/6r1/1P2P1k1/PKPP4/7r w - - 0 45",
          "uci": "h8h1",
          "label": "44...Rxh1",
          "eval": "-4.29"
        }
      ],
      "eval": "-4.33"
    }
  ],
  "ui": {
    "navFirst": "最初へ",
    "navPrev": "1手戻る",
    "navNext": "1手進む",
    "navLast": "最後へ",
    "backToPuzzle": "問題の局面に戻る",
    "puzzleLabel": "問題の局面",
    "startLabel": "開始局面",
    "bestLine": "最善手順",
    "playedLine": "実戦",
    "beforeNote": "◀ で、この局面までの対局の流れを見られるよ。",
    "historyNote": "対局の流れを見ているよ。駒は動かせない。▶ で問題の局面に戻れる。",
    "afterNote": "◀ ▶ で、最善手順や実戦の進行を前後に見られるよ。",
    "lineNote": "手順を見ているよ。",
    "evalTitle": "評価値（白視点）"
  }
};
