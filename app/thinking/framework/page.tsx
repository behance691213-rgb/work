import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "把思考变成可复用的决策系统｜杨浩",
  description:
    "从认知边界、问题拆解、结果推演到假设校验，整理九个思维模型，并形成一套可用于产品工作的决策框架。",
};

const toc = [
  ["origin", "为什么需要思考框架"],
  ["boundary", "01 先看见认知边界"],
  ["decompose", "02 再拆解问题"],
  ["deduce", "03 推演结果与风险"],
  ["noise", "04 降低解释噪声"],
  ["verify", "05 为判断增加校验器"],
  ["checklist", "一份可执行的清单"],
];

export default function ThinkingFrameworkArticle() {
  return (
    <main className="article-page">
      <header className="article-header">
        <a href={`${basePath}/#thinking`}><ArrowLeft /> 返回产品思考</a>
        <a className="article-brand" href={`${basePath}/`}>杨浩 / PRODUCT</a>
      </header>

      <article>
        <header className="article-hero">
          <div className="article-hero-inner">
            <div className="article-index">01</div>
            <div>
              <p className="article-kicker">PRODUCT THINKING · 思维模型 / 决策框架</p>
              <h1>把思考变成可复用的决策系统</h1>
              <p className="article-deck">
                思维模型的价值，不是让我们显得更聪明，而是在信息不完整、业务又足够复杂时，帮助我们少犯一些可以避免的错误。
              </p>
              <div className="article-meta">
                <span>杨浩</span>
                <span>九个思维模型</span>
                <span>产品决策方法</span>
              </div>
            </div>
          </div>
        </header>

        <div className="article-layout">
          <aside className="article-toc" aria-label="文章目录">
            <span>CONTENTS</span>
            <nav>
              {toc.map(([href, label]) => <a key={href} href={`#${href}`}>{label}</a>)}
            </nav>
          </aside>

          <div className="article-body">
            <p className="article-lead">
              真正危险的不是“不知道”，而是“不知道自己不知道”。一套好的思考框架，首先要让我们看见判断的边界，然后再帮助我们拆解问题、推演结果，并用现实反馈持续修正答案。
            </p>

            <section id="origin">
              <span className="article-section-label">WHY / 00</span>
              <h2>为什么需要一套思考框架？</h2>
              <p>
                在复杂问题面前，人很容易依赖熟悉的经验、职位带来的权威，或者一个听起来完整的故事。邓宁-克鲁格效应提醒我们：认知不足时，我们甚至很难意识到自身的不足。观点与现实发生冲突后，自尊、既有立场以及“决策者不承担后果”的结构，又会阻碍观点被修正。
              </p>
              <p>
                所以，思考框架并不是一张保证正确的答案表。它更像是一套<strong>认知防错机制</strong>：在形成结论之前，强迫自己多看一个视角；在采取行动之前，主动暴露假设和风险；在得到反馈之后，允许原有判断被更新。
              </p>
              <ol className="thinking-chain" aria-label="思考框架四个阶段">
                <li><span>01 / BOUNDARY</span><strong>识别边界</strong></li>
                <li><span>02 / DECOMPOSE</span><strong>拆解问题</strong></li>
                <li><span>03 / DEDUCE</span><strong>推演结果</strong></li>
                <li><span>04 / VERIFY</span><strong>验证并更新</strong></li>
              </ol>
            </section>

            <section id="boundary">
              <span className="article-section-label">BOUNDARY / 01</span>
              <h2>先看见认知边界：地图不等于疆域，经验也不等于事实</h2>
              <h3>地图不等于疆域本身</h3>
              <p>
                PRD、流程图、数据看板、用户画像和规则模型，都是对真实业务的压缩表达。它们能帮助团队协作，却永远不是现实本身。任何“地图”都带着时间截面、设计者视角和抽象损失；业务变化越快，地图失真的速度就越快。
              </p>
              <p>
                更重要的是，地图还会反过来改变疆域。当团队开始围绕某个指标考核时，人会调整行为去适应指标；当风控模型把某类交易定义为高风险时，审核资源也会随之倾斜。模型不是旁观者，它本身就是系统的一部分。
              </p>
              <h3>能力圈：真正的专业，是知道边界在哪里</h3>
              <p>
                能力圈不是“我熟悉哪些名词”，而是我是否经历过足够多的真实反馈，能否判断哪些信息仍然缺失，哪些结论可以快速形成，哪些问题必须交给更专业的人。在能力圈之内，我们不仅知道答案，也知道什么是可知的、什么暂时不可知。
              </p>
              <p>
                面对圈外问题，更可靠的做法是承认自己是陌生人：先补充基础知识，再带着经过思考的问题向专家求助，同时用通用思维模型检查专家意见的前提、利益关系和适用边界。
              </p>
            </section>

            <section id="decompose">
              <span className="article-section-label">DECOMPOSE / 02</span>
              <h2>再拆解问题：从第一性原理到思想实验</h2>
              <div className="model-grid">
                <div className="model-card">
                  <span>MODEL 03</span>
                  <h3>第一性原理</h3>
                  <p>把“行业一直如此”还原成事实、约束和假设，追问哪些条件不可再拆，哪些只是沿用已久的做法。</p>
                </div>
                <div className="model-card">
                  <span>MODEL 04</span>
                  <h3>思想实验</h3>
                  <p>在真实试错成本过高时，先构造假说与极端场景，在头脑中测试因果链条和系统边界。</p>
                </div>
              </div>
              <p>
                第一性原理不是寻找一份永恒真理，而是持续追问判断从哪里来：为什么我会这么想？支持它的证据是什么？如果反过来思考是否仍然成立？如果判断错了，后果是什么？甚至还要质疑最初的问题是否问对了。
              </p>
              <p>
                这一步在产品工作中尤其重要。用户提出“增加一个审批节点”，并不等于真实需求就是增加审批。真正的问题可能是责任不清、风险不可见，或现有规则无法覆盖例外。只有回到目的与约束，方案空间才会重新打开。
              </p>
              <p>
                思想实验则让我们在开发之前探索边界：如果交易量增长十倍会怎样？如果完全取消人工审核会怎样？如果最关键的数据缺失，系统还能做出什么判断？它不是随意想象，而是“问题—研究—假说—测试—结论—调整”的严谨循环。
              </p>
            </section>

            <section id="deduce">
              <span className="article-section-label">DEDUCE / 03</span>
              <h2>推演结果与风险：然后呢？失败又会怎样？</h2>
              <h3>二阶思维：不要只看第一个结果</h3>
              <p>
                一阶思维关注行动马上带来什么，二阶思维继续追问“然后呢”。一个看似提高效率的自动化规则，可能让异常更难被发现；一次为了短期转化而降低的准入门槛，可能在数月后放大履约和合规成本。决策从来不在真空中发生，时间、规模、阈值和参与者行为都会让结果继续扩散。
              </p>
              <h3>概率思维：用更新替代确定性幻觉</h3>
              <p>
                复杂系统很少提供百分之百确定的答案。更现实的方式，是先参考基本比率和历史信息形成初始判断，再根据新证据持续更新。同时要关注条件概率、肥尾风险和非对称结果：小概率事件如果损失巨大，就不能因为“通常不会发生”而被忽略。
              </p>
              <h3>逆向思维：除了追求成功，也要主动避免失败</h3>
              <p>
                当正面求解陷入僵局时，可以先定义最不能接受的结果，再反推哪些条件会导致它发生。做产品方案时，我会同时列出目标的驱动力与阻力：哪些因素推动用户完成任务，哪些摩擦会让流程中断；方案既要增强驱动力，也要移除关键阻力。
              </p>
            </section>

            <section id="noise">
              <span className="article-section-label">NOISE / 04</span>
              <h2>降低解释噪声：优先简单，也不要轻易推定恶意</h2>
              <div className="model-grid">
                <div className="model-card">
                  <span>MODEL 08</span>
                  <h3>奥卡姆剃刀</h3>
                  <p>当两个解释拥有相近的解释力时，优先选择变量更少、更容易理解和证伪的那个。</p>
                </div>
                <div className="model-card">
                  <span>MODEL 09</span>
                  <h3>汉隆剃刀</h3>
                  <p>能够用疏忽、能力不足或信息缺失解释的行为，不必首先归因于主动恶意。</p>
                </div>
              </div>
              <p>
                简单并不等于粗糙。一个解释需要同时成立的变量越多，整体出错的机会往往越大。奥卡姆剃刀帮助我们把有限的时间投入最有解释力、也最容易被验证的路径，而不是不断为复杂故事添加补丁。
              </p>
              <p>
                汉隆剃刀则是在协作中减少无效猜测。一个用户没有按流程提交资料，更常见的原因可能是提示不清、认知负担过高或操作被打断，而不是“用户故意不配合”。先排查信息、能力和环境问题，通常比揣测动机更有助于改进产品。
              </p>
            </section>

            <section id="verify">
              <span className="article-section-label">VERIFY / 05</span>
              <h2>为判断增加三个校验器</h2>
              <h3>可证伪性：什么证据出现时，我会承认自己错了？</h3>
              <p>
                如果一个判断永远能为自己找到解释，它就无法被真正检验。有效假设必须做出具体预测，并提前说明在什么条件下会被推翻。对产品方案而言，这意味着目标、指标、观察周期和失败阈值都要在实施前定义。
              </p>
              <h3>必要条件与充分条件：做到这些，真的一定成功吗？</h3>
              <p>
                许多方案只满足了成功的必要条件，却被包装成充分条件。上线推荐算法可能是提升匹配效率的必要条件，但数据质量、供给规模、用户反馈和运营策略仍会共同决定结果。区分二者，可以避免把“具备条件”误判为“保证成功”。
              </p>
              <h3>相关关系与因果关系：同时发生，不代表由它导致</h3>
              <p>
                指标共同变化只说明它们之间存在某种联系，不能直接证明谁导致了谁。要建立因果判断，还需要排除共同原因、选择偏差和时间因素，并通过对照、分组或更细的数据验证。否则，优化动作可能只是追逐一个漂亮但无效的相关性。
              </p>
            </section>

            <section id="checklist">
              <span className="article-section-label">PRACTICE / 06</span>
              <h2>把九个模型组合成一份决策清单</h2>
              <p>
                单独记住模型名称没有太大意义。真正有用的是把它们放进同一条决策链，在方案评审、需求分析或项目复盘时反复使用。
              </p>
              <ol className="decision-list">
                <li><span>01</span><div><strong>陈述现实</strong><p>区分事实、解释和观点。当前看到的是疆域本身，还是某张已经过时的地图？</p></div></li>
                <li><span>02</span><div><strong>确认边界</strong><p>这个判断是否在我的能力圈内？还缺哪些信息？谁能提供更可靠的专业反馈？</p></div></li>
                <li><span>03</span><div><strong>拆出假设</strong><p>回到目标、约束与不可再拆的事实，列出方案成立必须依赖的关键假设。</p></div></li>
                <li><span>04</span><div><strong>构造验证</strong><p>什么证据能支持或推翻假设？能否先用思想实验、原型或小规模 Demo 验证？</p></div></li>
                <li><span>05</span><div><strong>推演后果</strong><p>继续追问“然后呢”，观察短期与长期、局部与整体，以及规模变化后的二阶影响。</p></div></li>
                <li><span>06</span><div><strong>检查风险</strong><p>评估基本概率、极端损失和结果非对称性；再从失败结果反推必须避免的路径。</p></div></li>
                <li><span>07</span><div><strong>选择最小行动</strong><p>优先选择假设更少、解释力足够且容易证伪的方案，用反馈更新判断，而不是维护原结论。</p></div></li>
              </ol>
              <div className="article-callout">
                <p>
                  好的思考不是一次得出完美答案，而是让判断可以被看见、被质疑、被验证，也可以在现实变化后被更新。
                </p>
              </div>
            </section>
          </div>
        </div>
      </article>

      <footer className="article-footer">
        <div className="article-footer-inner">
          <p>杨浩 · 产品思考 01</p>
          <a href={`${basePath}/#thinking`}>继续查看产品思考 <ArrowUpRight /></a>
        </div>
      </footer>
    </main>
  );
}
