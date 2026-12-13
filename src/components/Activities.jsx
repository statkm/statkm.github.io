import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Link from '@mui/material/Link'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'

function Activities() {
  return (
    <Box
      component="main"
      sx={{
        flexGrow: 1,
        bgcolor: 'background.default',
        py: { xs: 2, sm: 6 },
      }}
    >
      <Container maxWidth="md" sx={{ px: { xs: 1, sm: 3 } }}>
        {/* International Conferences Section */}
        <Paper sx={{ p: { xs: 2, sm: 4 }, mb: { xs: 2, sm: 4 } }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: 'primary.main', mb: 3 }}>
            International Conferences
          </Typography>

          <Box component="ol" sx={{ pl: 2 }}>
            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>Shingo Kuroda, Sho Sakui, Kotaro Mizuma, Shunichiro Orihara, Takamasa Hashimoto</strong> (2026.8).
                Sensitivity Analysis for Principal Ignorability Assumption in Quantile Treatment Effect Estimation.{' '}
                <Link href="https://ww3.aievolution.com/JSMAnnual2026/Events/viewEv?ev=6982" target="_blank" rel="noopener">
                  JSM2026
                </Link>.
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>Kotaro Mizuma, Takamasa Hashimoto, Sho Sakui, Shingo Kuroda</strong> (2025.8).
                Estimation method of principal quantile treatment effect using principal scores and its application.{' '}
                <Link href="https://ww2.amstat.org/meetings/jsm/2025/index.cfm" target="_blank" rel="noopener">
                  2025 Joint Statistical Meetings (JSM2025)
                </Link>.
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>Kotaro Mizuma, Kosuke Morikawa</strong> (2025.8).
                Head-to-head Comparison Using Data Integration of Summary Data via Generalized Entropy Balancing.{' '}
                <Link href="https://ww2.amstat.org/meetings/jsm/2025/index.cfm" target="_blank" rel="noopener">
                  2025 Joint Statistical Meetings (JSM2025)
                </Link>.
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>Kotaro Mizuma, Tomoyuki Sugimoto</strong> (2019.9).
                Log-rank Test and Its Handicap Procedure Using Computational Algebraic Statistics.{' '}
                <Link href="https://www2.aeplan.co.jp/isbs2019/index.html" target="_blank" rel="noopener">
                  the 6th International Symposium on Biopharmaceutical Statistics (ISBS2019)
                </Link>.
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Domestic Conferences Section */}
        <Paper sx={{ p: { xs: 2, sm: 4 }, mb: { xs: 2, sm: 4 } }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: 'primary.main', mb: 3 }}>
            Domestic Conferences
          </Typography>

          <Box component="ol" sx={{ pl: 2 }}>
            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>作井 将, 水間 浩太郎, 黒田 晋吾, 折原 隼一郎, 橋本 隆正</strong> (2026.9).
                Principal Scores Estimation Using Covariate Balancing Propensity Scores Approach.{' '}
                <Link href="https://pub.confit.atlas.jp/ja/event/jfssa2026/session/ermJRgfi" target="_blank" rel="noopener">
                  2026年度統計関連学会連合大会
                </Link>.
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>水間 浩太郎, 黒田 晋吾, 作井 将, 折原 隼一郎, 橋本 隆正</strong> (2026.6).
                A Dichotomized Copula Approach for Multi-Arm Principal Stratification Without Monotonicity Assumption.{' '}
                <Link href="https://jscs.jp/conf-taikai40/" target="_blank" rel="noopener">
                  日本計算機統計学会第40回大会/The 40th Annual Meeting of Japanese Society of Computational Statistics
                </Link>.
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>黒田 晋吾、橋本 隆正、作井 将、水間 浩太郎</strong> (2025.5).
                Sensitivity analysis for principal ignorability assumption in principal quantile treatment effect estimation.{' '}
                <Link href="https://biometrics.ywstat.jp/2025/programme2025_08MAY2025.pdf" target="_blank" rel="noopener">
                  [link]
                </Link>{' '}
                <Link href="https://biometrics.ywstat.jp/2025/" target="_blank" rel="noopener">
                  2025年度日本計量生物学会年会
                </Link>.
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>作井 将、橋本 隆正、黒田 晋吾、水間 浩太郎</strong> (2025.2).
                主要層スコアによる分位点因果効果の推定方法とその臨床試験データへの適用事例.{' '}
                <Link href="https://pub.confit.atlas.jp/ja/event/jsctr16/presentation/P-130" target="_blank" rel="noopener">
                  [link]
                </Link>{' '}
                <Link href="https://pub.confit.atlas.jp/ja/event/jsctr16" target="_blank" rel="noopener">
                  第16回 日本臨床試験学会学術集会総会
                </Link>.
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>水間浩太郎, 杉本知之</strong> (2024.3).
                計算代数統計を利用したログランク検定.{' '}
                <Link href="https://jss2024spring.ywstat.jp/" target="_blank" rel="noopener">
                  第18回日本統計学会春季集会
                </Link>. (invited)
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>Kotaro Mizuma, Takamasa Hashimoto, Sho Sakui, Shingo Kuroda</strong> (2023.9).
                Principal quantile treatment effect estimation using principal scores.{' '}
                <Link href="https://confit.atlas.jp/guide/event/jfssa2023/subject/2APM1-01/category?cryptoId=" target="_blank" rel="noopener">
                  [link]
                </Link>{' '}
                <Link href="https://confit.atlas.jp/guide/event/jfssa2023/top" target="_blank" rel="noopener">
                  2023年度統計関連学会連合大会
                </Link>.
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>水間浩太郎, 濵田悦生</strong> (2018.9).
                オンライン学習におけるディリクレ過程.{' '}
                <Link href="http://www.jfssa.jp/taikai/2018/table/program_detail/pdf/201-250/J10245.pdf" target="_blank" rel="noopener">
                  [pdf]
                </Link>{' '}
                <Link href="http://www.jfssa.jp/taikai/2018/index.html" target="_blank" rel="noopener">
                  2018年度統計関連学会連合大会
                </Link>.
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>水間浩太郎, 杉本知之</strong> (2018.3).
                計算代数統計を利用した生存時間解析.{' '}
                <Link href="http://www.jss.gr.jp/convention/spring12/" target="_blank" rel="noopener">
                  第12回日本統計学会春季集会(東京)
                </Link>. 学生優秀発表賞受賞.
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Talks Section */}
        <Paper sx={{ p: { xs: 2, sm: 4 }, mb: { xs: 2, sm: 4 } }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: 'primary.main', mb: 3 }}>
            Talks
          </Typography>

          <Box component="ol" sx={{ pl: 2 }}>
            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>高浪 洋平, 仲家 諒, 佐々木 英麿, 水間 浩太郎</strong> (2026.8).
                臨床試験におけるAIによる統計解析・プログラミング関連業務効率化の取り組み.{' '}
                <Link href="https://www.link-j.org/event/article-52801.html" target="_blank" rel="noopener">
                  製薬×データサイエンスMeetup2026
                </Link>.
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>水間浩太郎</strong> (2026.6).
                A Dichotomized Copula Approach for Multi-Arm Principal Stratification Without Monotonicity Assumption.{' '}
                <Link href="http://kdss.org/wp/wp-content/uploads/hpb-media/img/file1.pdf" target="_blank" rel="noopener">
                  第10回 かごしまデータ科学記念シンポジウム
                </Link>.
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>水間浩太郎</strong> (2025.11).
                ICH-E9(R1) Estimandの概念と臨床試験における適用事例.{' '}
                <Link href="https://www.med.osaka-u.ac.jp/pub/biostat/archives/category/seminar" target="_blank" rel="noopener">
                  大阪医学統計学セミナー
                </Link> (大阪).
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>橋本隆正, 舟尾暢男, 水間浩太郎</strong> (2025.9).
                Wilcoxon-Mann-Whitney（WMW）検定の問題点とBrunner Munzel検定への展望：SASを用いたBrunner Munzel検定の実装.{' '}
                <Link href="https://sas-user2025.ywstat.jp/" target="_blank" rel="noopener">
                  SASユーザー総会2025
                </Link> (東京). 優秀論文賞受賞.
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>水間浩太郎</strong> (2025.1).
                Rshinyによる簡単アプリ作成入門.{' '}
                <Link href="https://drive.google.com/file/d/1kM66MGj9qFUVpQO6QVmbUsGmEC2dWQtg/view" target="_blank" rel="noopener">
                  第5回ナニワデータサイエンス研究会
                </Link> (大阪).
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>Kotaro Mizuma, Takamasa Hashimoto, Sho Sakui, Shingo Kuroda</strong> (2022.12).
                Principal quantile treatment effect estimation using principal scores.{' '}
                <Link href="http://kdss.org/wp/wp-content/uploads/2022/11/KDSS3rd_symposium.pdf" target="_blank" rel="noopener">
                  第3回 かごしまデータ科学シンポジウム in OSAKA
                </Link> (大阪).
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>水間浩太郎, 杉本知之</strong> (2018.9).
                計算代数統計を利用した一般化ログランク検定. 医学統計研究会 秋季セミナー鹿児島2018 (鹿児島).
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>水間浩太郎, 濵田悦生</strong> (2018.8).
                ディリクレ過程を利用した高速アルゴリズム.{' '}
                <Link href="http://www.jams.or.jp/kaiho/kaiho-107.pdf" target="_blank" rel="noopener">
                  国際数理科学協会 2018 年度年会
                </Link> (大阪).
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>水間浩太郎, 杉本知之</strong> (2018.8).
                計算代数統計における効率的なマルコフ基底.{' '}
                <Link href="https://www.rs.tus.ac.jp/shinya_sugawara/ysg2018/" target="_blank" rel="noopener">
                  統計サマーセミナー2018
                </Link> (岐阜).
              </Typography>
            </Box>

            <Box component="li" sx={{ mb: 2 }}>
              <Typography variant="body2">
                <strong>水間浩太郎, 杉本知之</strong> (2017.9).
                MCMCによるMantel-Haenszel正確検定. 医学統計研究会 秋季セミナー鹿児島2017 (鹿児島).
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Academic Service Section (査読・座長) */}
        <Paper sx={{ p: { xs: 2, sm: 4 } }}>
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: 'primary.main', mb: 3 }}>
            Academic Service
          </Typography>

          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Peer Review
          </Typography>
          <Box component="ul" sx={{ pl: 2, mt: 0, mb: 3 }}>
            <Box component="li">
              <Typography variant="body2">
                <em>Statistics in Medicine</em> (2026–present)
              </Typography>
            </Box>
          </Box>

          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            Session Chair
          </Typography>
          <Box component="ul" sx={{ pl: 2, my: 0 }}>
            <Box component="li">
              <Typography variant="body2">
                "Medical Statistics (1)",{' '}
                <Link href="https://confit.atlas.jp/guide/event/jfssa2023/top" target="_blank" rel="noopener">
                  2023 Japanese Joint Statistical Meeting
                </Link>.
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  )
}

export default Activities
