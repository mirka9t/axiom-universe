/* AXIOM — deeper SAT Math lessons for sampling, nonlinear equations and coordinates. */
function GX(alt,svg,caption){
  return '<figure class="fig gx-viz"><svg viewBox="0 0 420 210" role="img" aria-label="'+esc(alt)+'" focusable="false">'+svg+'</svg><figcaption>'+caption+'</figcaption></figure>';
}
function GXTXT(x,y,text,size,color,anchor){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(anchor||"middle")+'" font-size="'+(size||13)+'" font-weight="700" fill="'+(color||"var(--ink)")+'">'+text+'</text>'}

NEWUNIT({id:"infer",em:"🧪",color:"#dff4eb",title:"Samples, uncertainty & study design",tag:"Learn what a sample can tell you about a population, how to read a margin of error, and when a study supports an association or a cause-and-effect claim.",prac:[],quiz:[],cards:[],lessons:[
{id:"l1",t:"Population, sample & representative evidence",mins:13,h:`
<p>A statistic is only as useful as the group it describes. A survey of 500 people can sound impressive, but before trusting its result ask: <strong>Who was the study trying to describe?</strong> and <strong>How were the people chosen?</strong> Those answers determine how far the result can travel beyond the respondents.</p>
<h3>Population, sample, parameter, statistic</h3>
<p>The <strong>population</strong> is the full group a question is about. The <strong>sample</strong> is the smaller group actually measured. A number describing a population is a <strong>parameter</strong>; a number calculated from the sample is a <strong>statistic</strong>.</p>
<div class="fbox">population → sample → collect data → calculate a statistic → estimate a population parameter</div>
<p>A school wants to know the average time its 1,200 students spend on homework each night. Asking every student is a census. Asking 120 students gives a sample. Its mean is a statistic used to estimate the population mean; it is not a known fact about every student.</p>
${GX("A population with a smaller sample highlighted",(function(){var s='<rect x="24" y="22" width="218" height="158" rx="16" fill="var(--soft)" stroke="var(--line)"/><rect x="267" y="22" width="128" height="158" rx="16" fill="color-mix(in srgb,var(--blue) 9%,var(--paper))" stroke="var(--blue)"/>'+GXTXT(133,45,"Population",13)+GXTXT(331,45,"Sample",13);for(var i=0;i<16;i++){var x=48+(i%4)*49,y=70+Math.floor(i/4)*27,sel=[1,6,10,14].indexOf(i)>-1;s+='<circle class="gx-dot '+(sel?"gx-pop":"")+'" style="animation-delay:'+(i*.06)+'s" cx="'+x+'" cy="'+y+'" r="8" fill="'+(sel?"var(--violet)":"var(--blue)")+'"/>'}for(i=0;i<4;i++)s+='<circle class="gx-pop" style="animation-delay:'+(i*.12)+'s" cx="295" cy="'+(72+i*27)+'" r="8" fill="var(--violet)"/>';s+='<path d="M246 101h18m-7-7 7 7-7 7" fill="none" stroke="var(--ink2)" stroke-width="2"/>'+GXTXT(331,177,"selected members",10,"var(--ink2)");return s})(),"The illustration highlights part of a larger group. Real samples are selected by a stated method, not by color or convenience.")}
<h3>What makes a sample representative?</h3>
<p>A <strong>simple random sample</strong> gives every possible group of the chosen size an equal chance of selection. Other probability designs, such as stratified sampling, use planned random selection within groups. A sound design reduces systematic selection bias. Random selection does <em>not</em> guarantee that every sample perfectly matches the population; different random samples naturally vary.</p>
<p>A large sample can reduce random variation, but it cannot repair a biased selection process. If a university surveys only students who visit the gym, adding thousands of gym visitors still does not make the sample representative of all university students.</p>
<h3>Common ways a sample can mislead</h3>
<ul><li><strong>Convenience sample:</strong> ask whoever is easiest to reach; harder-to-reach people may be left out.</li><li><strong>Voluntary response:</strong> invite people to opt in; people with strong opinions may answer more often.</li><li><strong>Undercoverage:</strong> part of the target population has little or no chance of selection.</li><li><strong>Nonresponse:</strong> selected people do not answer; responders may differ from nonresponders.</li><li><strong>Leading wording:</strong> the question nudges people toward a particular response.</li></ul>
<div class="eg"><div class="lab">WORKED EXAMPLE</div>A city asks residents about a new bus route through a voluntary poll on the transit department's page. Even if many people answer, frequent riders may be more likely to see the poll. The result may suffer from <strong>voluntary-response and coverage bias</strong>; the number of answers alone does not fix that.</div>
<h3>A quick audit before you generalize</h3>
<ol><li>Name the target population precisely.</li><li>Check whether the sampling frame reaches that population.</li><li>Identify who chose to participate and who may be missing.</li><li>Limit the conclusion to the group the design can reasonably represent.</li></ol>
<div class="tip"><b>Keep the claim narrow.</b> A random sample from one school can support an estimate about that school's students. By itself, it does not support an estimate about every student in a country.</div>
${QC("A newspaper invites readers to click an online poll. What is a likely concern? Type voluntary response or random assignment.","voluntary response","People choose for themselves whether to take part, so those with strong views may be overrepresented.")}
${QC("A random sample is drawn from one school. Which group is the direct target: that school or all students?","that school","The sampling frame came from one school, so it directly supports conclusions about that school's student population.")}
`},
{id:"l2",t:"Sample estimates & margin of error",mins:14,h:`
<p>A sample result is not the exact population value. If a poll estimates that 52% of students prefer a later lunch, another random sample would likely produce a somewhat different percentage. A <strong>margin of error</strong> summarizes part of that sampling uncertainty under a stated statistical method.</p>
<h3>Read the interval correctly</h3>
<p>If a report gives <strong>52% ± 4 percentage points</strong>, subtract and add four percentage points:</p>
<div class="fbox">lower end = 52% − 4 points = 48%<br>upper end = 52% + 4 points = 56%<br>reported interval: 48% to 56%</div>
<p>The estimate is 52%; the interval's width is 8 percentage points. Do not confuse <em>percentage points</em> with a percent change. Moving from 52% to 56% is a rise of 4 percentage points; relative to 52%, that is about a 7.7% increase.</p>
${GX("An estimate of 52 percent with a margin of error of four percentage points",'<line x1="55" y1="112" x2="365" y2="112" stroke="var(--ink2)" stroke-width="2"/><line class="gx-draw" x1="142" y1="112" x2="278" y2="112" stroke="var(--blue)" stroke-width="11" stroke-linecap="round"/><line x1="142" y1="88" x2="142" y2="136" stroke="var(--ink)" stroke-width="2"/><line x1="278" y1="88" x2="278" y2="136" stroke="var(--ink)" stroke-width="2"/><circle class="gx-pulse" cx="210" cy="112" r="9" fill="var(--violet)"/>'+GXTXT(142,73,"48%",12)+GXTXT(210,73,"52% estimate",12,"var(--violet)")+GXTXT(278,73,"56%",12)+GXTXT(210,167,"± 4 percentage points",13,"var(--blue)"),"The interval runs from 48% to 56%. It summarizes sampling uncertainty under the method; it does not promise every source of error is covered.")}
<h3>What a margin of error does and does not mean</h3>
<p>Margin of error is tied to a statistical procedure and usually a stated confidence level. In repeated sampling under the model's assumptions, that procedure is designed to produce intervals that capture the fixed population value at the stated long-run rate. A particular interval is not a guarantee that the true value lies inside it.</p>
<p>It also does not automatically account for every problem. Nonresponse, biased coverage, confusing questions, inaccurate answers, and data-processing mistakes can shift results in ways a sampling margin of error does not describe. A narrow interval cannot rescue a poorly designed survey.</p>
<h3>Sample size and uncertainty</h3>
<p>When design and confidence level stay the same, a larger well-chosen random sample generally reduces sampling variability. The improvement has diminishing returns: roughly quadrupling a simple random sample cuts its sampling margin of error about in half, not to one quarter. This is a rule of thumb for common settings, not a universal formula for every study.</p>
<div class="eg"><div class="lab">WORKED EXAMPLE</div>A survey reports 61% support with a margin of error of 3 percentage points. Its interval is 58% to 64%. The interval is above 50%, so under the reported model the estimate supports majority support in the stated population. That conclusion still depends on a sound sampling design and a clearly defined population.</div>
<h3>Compare estimates cautiously</h3>
<p>Overlapping intervals do not prove that two populations are identical. Nonoverlapping intervals are evidence that the estimates differ under the methods used, but a formal comparison may need more information. Check whether both polls measured the same group, used comparable wording, and were conducted at comparable times.</p>
<div class="trap"><b>Trap:</b> “52% ± 4%” does not mean exactly 4% of respondents were wrong. The margin describes uncertainty in an estimate, not a count of incorrect answers.</div>
${QC("A poll reports 47% ± 5 percentage points. What is the upper endpoint?","52","47 + 5 = 52%.")}
${QC("Which usually reduces sampling variability in a well-designed random sample: a larger sample or a more biased sample? Type larger or biased.","larger","Increasing the sample size generally reduces random sampling variability; bias is a separate design problem.")}
`},
{id:"l3",t:"Observational studies, experiments & cause",mins:14,h:`
<p>Two variables can move together without one causing the other. To judge a cause-and-effect claim, identify whether researchers merely observed existing differences or deliberately assigned a treatment. The distinction controls what conclusion is justified.</p>
<h3>Observational study: measure what already happens</h3>
<p>In an <strong>observational study</strong>, researchers record exposures, choices, or outcomes without assigning participants to a treatment. Such a study can reveal an association and can be valuable when an experiment would be impractical or unethical. But groups may differ in other ways that also affect the outcome.</p>
<div class="eg"><div class="lab">EXAMPLE</div>Students who sleep longer have higher average quiz scores. This is an observed association. It does not prove that extra sleep alone caused higher scores: prior achievement, health, schedules, or study habits could be related to both sleep and scores.</div>
<h3>Experiment: assign a treatment</h3>
<p>In an experiment, researchers assign participants to conditions. A <strong>randomized experiment</strong> uses chance to assign a treatment group and a comparison group. If the groups are treated alike apart from the assigned treatment, an outcome difference can support a causal conclusion for the participants studied. Random assignment balances known and unknown factors <em>on average</em>; it does not make groups perfectly identical in every particular study.</p>
${GX("Participants are randomly assigned to treatment or comparison groups and outcomes are compared",'<rect x="18" y="76" width="96" height="54" rx="12" fill="var(--soft)" stroke="var(--line)"/><rect x="161" y="27" width="102" height="54" rx="12" fill="color-mix(in srgb,var(--blue) 13%,var(--paper))" stroke="var(--blue)"/><rect x="161" y="128" width="102" height="54" rx="12" fill="color-mix(in srgb,var(--violet) 13%,var(--paper))" stroke="var(--violet)"/><rect x="307" y="76" width="96" height="54" rx="12" fill="var(--soft)" stroke="var(--line)"/><path class="gx-draw" d="M114 102h22M136 102V54h20M136 102v53h20M263 54h22v48h20M263 155h22v-53h20" fill="none" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="5 4"/>'+GXTXT(66,99,"Participants",11)+GXTXT(212,51,"Treatment",11,"var(--blue)")+GXTXT(212,152,"Comparison",11,"var(--violet)")+GXTXT(355,99,"Compare",11)+GXTXT(212,101,"random",10,"var(--ink2)"),"Random assignment separates participants who enrolled into study conditions. It strengthens causal comparison; random sampling is a different step that governs how broadly results may generalize.")}
<h3>Selection and assignment answer different questions</h3>
<div class="fbox">random selection → helps decide whether results generalize to a population<br>random assignment → helps decide whether a treatment caused a difference</div>
<p>A study can use one, both, or neither. A randomized experiment with volunteers may support a causal statement about those participants, but volunteers may not represent the whole population. A random survey can estimate a population percentage, but it did not assign a treatment and therefore cannot establish that a factor caused an outcome.</p>
<h3>Confounding variables</h3>
<p>A <strong>confounder</strong> is a factor entangled with both the proposed cause and the outcome, making their separate effects hard to distinguish. An observational comparison of people who choose to exercise and those who do not may be confounded by age or health. Researchers can measure and adjust for some factors, but adjustment depends on good data and assumptions; it is not identical to random assignment.</p>
<h3>Describe evidence honestly</h3>
<ul><li>For an observational study, say “associated with” or “related to.”</li><li>A randomized experiment may support a causal claim for the studied setting, subject to execution and uncertainty.</li><li>For either design, check who participated before generalizing outside the study.</li></ul>
<div class="tip"><b>Useful question:</b> “Who assigned the treatment?” If participants chose it or researchers only observed it, the study is not a randomized experiment.</div>
${QC("Researchers randomly assign volunteers to two study plans. Which supports a causal comparison: random assignment or random sampling? Type assignment or sampling.","assignment","Random assignment is the design feature that supports comparing effects of assigned plans.")}
${QC("A survey finds gardeners report lower stress. Does that by itself prove gardening caused lower stress? Type yes or no.","no","An observational association may have other explanations, including confounding and selection effects.")}
`}
]}, "data");

NEWUNIT({id:"nonlin",em:"🧭",color:"#eee5ff",title:"Rational & radical equations",tag:"Solve equations with fractions and roots without losing domain restrictions. Learn why checking in the original equation matters.",prac:[],quiz:[],cards:[],lessons:[
{id:"l1",t:"Rational expressions & forbidden values",mins:13,h:`
<p>A <strong>rational expression</strong> is a fraction whose numerator and denominator are polynomials. First record which inputs make an original denominator zero. Those inputs are excluded even if a factor later cancels.</p>
<h3>Factor before you simplify</h3>
<p>For <span class="fx">(x² − 9)/(x − 3)</span>, factor the numerator: <span class="fx">x² − 9 = (x − 3)(x + 3)</span>. When <span class="fx">x ≠ 3</span>, the shared factor cancels and the expression equals <span class="fx">x + 3</span>. At <span class="fx">x = 3</span>, however, the original denominator is zero. The simplified expression gives 6 there, while the original fraction is undefined. The two expressions agree only for <span class="fx">x ≠ 3</span>.</p>
${GX("A number line showing x equals 3 excluded from the original rational expression",'<line x1="44" y1="112" x2="376" y2="112" stroke="var(--ink2)" stroke-width="2"/><path d="M72 112h258" stroke="var(--blue)" stroke-width="7" stroke-linecap="round"/><circle cx="210" cy="112" r="10" fill="var(--paper)" stroke="var(--red)" stroke-width="3"/>'+GXTXT(210,76,"x = 3 excluded",12,"var(--red)")+GXTXT(110,153,"allowed",11,"var(--ink2)")+GXTXT(310,153,"allowed",11,"var(--ink2)"),"Canceling a factor simplifies values where the original fraction is defined. It does not fill the hole where its original denominator was zero.")}
<h3>Restrictions come from the original denominator</h3>
<ol><li>Factor each denominator.</li><li>Set each denominator equal to zero.</li><li>Exclude those values before simplifying.</li><li>Carry the restrictions into any equation you solve later.</li></ol>
<div class="eg"><div class="lab">WORKED EXAMPLE</div>Simplify <span class="fx">(x² + 5x + 6)/(x² − 4)</span>. Factor: <span class="fx">(x + 2)(x + 3)/[(x − 2)(x + 2)]</span>. The original denominator excludes <span class="fx">x = 2</span> and <span class="fx">x = −2</span>. Cancel <span class="fx">(x + 2)</span>: the simplified form is <span class="fx">(x + 3)/(x − 2)</span>, with both original restrictions still attached.</div>
<h3>Why cancellation is legal</h3>
<p>Canceling a factor is division of numerator and denominator by the same <em>nonzero</em> quantity. It is legal only when that factor is not zero. For the same reason, you cannot divide both sides of an equation by an expression that might equal zero without checking the zero case separately.</p>
<div class="trap"><b>Common error:</b> concluding <span class="fx">(x² − 9)/(x − 3)</span> is defined at <span class="fx">x = 3</span> after cancellation. Cancellation does not undo the zero denominator in the original expression.</div>
${QC("For (x + 1)/(x − 5), which value is excluded? Enter the number.","5","The denominator x − 5 is zero when x = 5.")}
${QC("For (x² − 16)/(x − 4), which value is excluded?","4","Factor x² − 16 = (x − 4)(x + 4); the original denominator excludes x = 4.")}
`},
{id:"l2",t:"Solve rational equations and check restrictions",mins:15,h:`
<p>Rational equations contain a variable in at least one denominator. Clearing denominators can make them easier to solve, but it creates a risk: a value excluded from the original equation may appear as a solution of the cleared equation. Write restrictions first and check every candidate in the original equation.</p>
<h3>A reliable solve-and-check routine</h3>
<ol><li>List values that make an original denominator zero.</li><li>Find the least common denominator (LCD).</li><li>Multiply every term on both sides by the LCD.</li><li>Solve the resulting equation.</li><li>Reject excluded values and substitute the remaining candidates into the original.</li></ol>
<div class="fbox">clear denominators → solve → reject forbidden values → check in the original</div>
<h3>Worked example with a linear result</h3>
<div class="eg"><div class="lab">EXAMPLE</div>Solve <span class="fx">2/(x − 1) = 1</span>. Restriction: <span class="fx">x ≠ 1</span>. Multiply by <span class="fx">x − 1</span>: <span class="fx">2 = x − 1</span>, so <span class="fx">x = 3</span>. It is allowed. Check: <span class="fx">2/(3 − 1) = 1</span>. Solution: <strong>x = 3</strong>.</div>
<h3>When the equation becomes quadratic</h3>
<div class="eg"><div class="lab">EXAMPLE</div>Solve <span class="fx">1/x + 1/(x + 2) = 3/4</span>. Restrictions: <span class="fx">x ≠ 0, −2</span>. The LCD is <span class="fx">4x(x + 2)</span>. Multiply every term: <span class="fx">4(x + 2) + 4x = 3x(x + 2)</span>. Simplify: <span class="fx">3x² − 2x − 8 = 0</span>, then factor: <span class="fx">(3x + 4)(x − 2) = 0</span>. Candidates are <span class="fx">−4/3</span> and <span class="fx">2</span>. Neither is restricted; substituting both confirms each. Both are solutions.</div>
${GX("The steps for solving a rational equation",'<rect x="14" y="81" width="74" height="48" rx="10" fill="var(--soft)" stroke="var(--line)"/><rect x="100" y="81" width="74" height="48" rx="10" fill="color-mix(in srgb,var(--blue) 12%,var(--paper))" stroke="var(--blue)"/><rect x="186" y="81" width="74" height="48" rx="10" fill="color-mix(in srgb,var(--violet) 12%,var(--paper))" stroke="var(--violet)"/><rect x="272" y="81" width="60" height="48" rx="10" fill="color-mix(in srgb,var(--amber) 14%,var(--paper))" stroke="var(--amber)"/><rect x="344" y="81" width="62" height="48" rx="10" fill="color-mix(in srgb,var(--grn) 14%,var(--paper))" stroke="var(--grn)"/><path class="gx-draw" d="M88 105h12m74 0h12m74 0h12m60 0h12" fill="none" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="4 3"/>'+GXTXT(51,100,"Restrictions",10)+GXTXT(137,100,"LCD",11)+GXTXT(223,100,"Solve",11)+GXTXT(302,100,"Reject",10)+GXTXT(375,100,"Check",11),"Identify restrictions, clear denominators, solve, reject excluded candidates, then check the original equation.")}
<h3>Why checking is not optional</h3>
<p>Multiplying by an expression that is zero at a forbidden value changes the equation's domain. Algebra may produce an extraneous candidate, or a division step may hide a special case. Substitution into the original equation is the final test. A candidate that makes a denominator zero is never a solution to that original equation.</p>
<div class="trap"><b>Do not multiply only one term.</b> When clearing fractions, multiply <em>every term on both sides</em> by the LCD, including constants.</div>
${QC("Solve 3/(x + 1) = 1. Enter the solution.","2","Restriction x ≠ −1. Multiply by x + 1: 3 = x + 1, so x = 2; it is allowed.")}
${QC("In (x − 2)/(x + 4) = 0, which value is forbidden?","-4","The denominator is zero at x = −4.")}
`},
{id:"l3",t:"Radical equations & nonlinear systems",mins:16,h:`
<p>A radical equation has a variable under a root. Squaring both sides can remove a square root, but it is not reversible for all real numbers: <span class="fx">a = b</span> implies <span class="fx">a² = b²</span>, but <span class="fx">a² = b²</span> can also happen when <span class="fx">a = −b</span>. Squaring can introduce candidates that fail the original equation.</p>
<h3>Check the domain before you square</h3>
<p>For a real square root, the radicand must be nonnegative. Also check the other side. If <span class="fx">√(x + 4) = x − 2</span>, the left side is nonnegative, so the right side must be nonnegative too: <span class="fx">x − 2 ≥ 0</span>. Thus <span class="fx">x ≥ 2</span>.</p>
<div class="eg"><div class="lab">WORKED EXAMPLE</div>Solve <span class="fx">√(x + 4) = x − 2</span>. Square: <span class="fx">x + 4 = (x − 2)² = x² − 4x + 4</span>. Rearrange: <span class="fx">x² − 5x = 0</span>, so candidates are <span class="fx">x = 0</span> and <span class="fx">x = 5</span>. The domain rejects 0. Check 5: <span class="fx">√9 = 3</span> and <span class="fx">5 − 2 = 3</span>. Solution: <strong>x = 5</strong>.</div>
${GX("Graphs of square root of x plus four and x minus two meet at x equals five",'<line x1="54" y1="170" x2="374" y2="170" stroke="var(--ink2)" stroke-width="2"/><line x1="54" y1="170" x2="54" y2="28" stroke="var(--ink2)" stroke-width="2"/><path class="gx-draw" d="M54 170 C95 124 135 101 177 83 S267 57 374 43" fill="none" stroke="var(--blue)" stroke-width="4"/><path class="gx-draw" style="animation-delay:.35s" d="M54 194 L374 34" fill="none" stroke="var(--violet)" stroke-width="3"/><circle class="gx-pulse" cx="254" cy="94" r="7" fill="var(--red)"/><line x1="254" y1="94" x2="254" y2="170" stroke="var(--red)" stroke-dasharray="4 4"/>'+GXTXT(143,54,"√(x + 4)",11,"var(--blue)")+GXTXT(317,57,"x − 2",11,"var(--violet)")+GXTXT(254,190,"x = 5",11,"var(--red)"),"The original equations meet at x = 5. This sketch is illustrative; substitution verifies the exact result.")}
<h3>Check every candidate in the original</h3>
<p>For <span class="fx">√(2x + 3) = x</span>, the right side requires <span class="fx">x ≥ 0</span>. Squaring gives <span class="fx">2x + 3 = x²</span>, or <span class="fx">(x − 3)(x + 1) = 0</span>, with candidates 3 and −1. Check them: 3 works because <span class="fx">√9 = 3</span>; −1 fails because <span class="fx">√1 = 1</span>, not −1. Keep only <strong>x = 3</strong>.</p>
<h3>Systems with a line and a parabola</h3>
<p>A system asks for points that satisfy both equations. If <span class="fx">y = 4</span> and <span class="fx">y = x²</span>, set the expressions equal: <span class="fx">x² = 4</span>, so <span class="fx">x = −2</span> or <span class="fx">x = 2</span>. Substituting gives two points: <span class="fx">(−2, 4)</span> and <span class="fx">(2, 4)</span>. A line and a parabola may meet twice, once, or not at all.</p>
<p>After substitution, a typical system becomes <span class="fx">ax² + bx + c = 0</span>. The discriminant <span class="fx">b² − 4ac</span> tells how many distinct real x-values there are: positive means two, zero means one repeated value, and negative means none. If the quadratic coefficient cancels, use the simpler equation that remains.</p>
<h3>Use a graph, then verify with algebra</h3>
<p>A graph helps predict how many intersections to look for and roughly where they lie. It may hide an intersection outside the viewing window, and a plotted point is approximate. Solve algebraically when exact coordinates are required, then substitute each ordered pair into both equations.</p>
<div class="trap"><b>Keep candidates separate from solutions.</b> A candidate becomes a solution only after it satisfies the original equation or both equations in the system.</div>
${QC("Solve √(x + 5) = 3. Enter x.","4","Square: x + 5 = 9, so x = 4; check √9 = 3.")}
${QC("How many real points satisfy y = x² and y = −1? Enter 0, 1, or 2.","0","Substitution gives x² = −1, which has no real solution.")}
`}
]}, "infer");

NEWUNIT({id:"coordx",em:"📍",color:"#dff0ff",title:"Coordinate geometry: lines, distance & circles",tag:"Connect algebra and geometry on the coordinate plane. Derive distance and midpoint, build line equations, and read circles from their equations.",prac:[],quiz:[],cards:[],lessons:[
{id:"l1",t:"Distance and midpoint from the coordinate grid",mins:13,h:`
<p>Coordinates turn position into numbers. For <span class="fx">A(x₁, y₁)</span> and <span class="fx">B(x₂, y₂)</span>, horizontal separation is the difference in x-coordinates and vertical separation is the difference in y-coordinates. These form the legs of a right triangle, so the Pythagorean theorem gives straight-line distance.</p>
<div class="fbox">distance AB = √[(x₂ − x₁)² + (y₂ − y₁)²]</div>
${GX("A right triangle joining points two comma one and six comma four",'<line x1="54" y1="174" x2="364" y2="174" stroke="var(--ink2)" stroke-width="2"/><line x1="54" y1="174" x2="54" y2="28" stroke="var(--ink2)" stroke-width="2"/><path d="M100 160h160v-120" fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="4 4"/><path class="gx-draw" d="M100 160 L260 40" fill="none" stroke="var(--blue)" stroke-width="4"/><circle cx="100" cy="160" r="7" fill="var(--violet)"/><circle class="gx-pulse" cx="260" cy="40" r="7" fill="var(--red)"/><path d="M244 160v-16h16" fill="none" stroke="var(--ink2)" stroke-width="2"/>'+GXTXT(100,180,"A(2, 1)",11,"var(--violet)")+GXTXT(260,28,"B(6, 4)",11,"var(--red)")+GXTXT(180,157,"run = 4",11,"var(--ink2)")+GXTXT(281,101,"rise = 3",11,"var(--ink2)"),"The horizontal and vertical changes are 4 and 3. Distance is √(4² + 3²) = 5.")}
<h3>Worked distance example</h3>
<div class="eg"><div class="lab">EXAMPLE</div>Find the distance from <span class="fx">(−1, 2)</span> to <span class="fx">(5, 10)</span>. The changes are <span class="fx">Δx = 5 − (−1) = 6</span> and <span class="fx">Δy = 10 − 2 = 8</span>. Distance: <span class="fx">√(6² + 8²) = √100 = 10</span>. Reversing subtraction order gives the same distance because each change is squared.</div>
<h3>Midpoint means average the coordinates</h3>
<p>The midpoint lies halfway between the endpoints. Halfway in x is the average of the x-coordinates; halfway in y is the average of the y-coordinates.</p>
<div class="fbox">midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2)</div>
<div class="eg"><div class="lab">EXAMPLE</div>The midpoint of <span class="fx">(−1, 2)</span> and <span class="fx">(5, 10)</span> is <span class="fx">((−1 + 5)/2, (2 + 10)/2) = (2, 6)</span>. It is 3 units right and 4 units up from each endpoint.</div>
<h3>When a coordinate is unknown</h3>
<p>If the midpoint is given, set each average equal to its known midpoint coordinate and solve. If <span class="fx">(2, 6)</span> is the midpoint of <span class="fx">(−1, 2)</span> and <span class="fx">(x, y)</span>, then <span class="fx">(−1 + x)/2 = 2</span> gives <span class="fx">x = 5</span>, and <span class="fx">(2 + y)/2 = 6</span> gives <span class="fx">y = 10</span>.</p>
<div class="tip"><b>Units:</b> if each coordinate unit represents 1 metre, distance is measured in metres. Do not leave a distance squared; that would have square-metre units.</div>
${QC("Find the distance between (1, 2) and (4, 6). Enter the number.","5","The changes are 3 and 4; √(3² + 4²) = 5.")}
${QC("Find the x-coordinate of the midpoint of (−2, 7) and (8, 1).","3","Average the x-values: (−2 + 8)/2 = 3.")}
`},
{id:"l2",t:"Slope, parallel lines & perpendicular lines",mins:14,h:`
<p>Slope describes how quickly a line rises or falls as you move to the right. For two distinct points, compute vertical change divided by horizontal change. Keep subtraction order consistent in numerator and denominator.</p>
<div class="fbox">slope m = (y₂ − y₁)/(x₂ − x₁) = rise/run</div>
<h3>Build a line from two points</h3>
<div class="eg"><div class="lab">WORKED EXAMPLE</div>Find the line through <span class="fx">(2, 3)</span> and <span class="fx">(6, 11)</span>. Slope: <span class="fx">(11 − 3)/(6 − 2) = 8/4 = 2</span>. Use point-slope form <span class="fx">y − y₁ = m(x − x₁)</span>: <span class="fx">y − 3 = 2(x − 2)</span>. Simplify: <strong><span class="fx">y = 2x − 1</span></strong>. Both given points satisfy this equation.</div>
${GX("A line through two points with rise eight and run four",'<line x1="52" y1="172" x2="370" y2="172" stroke="var(--ink2)" stroke-width="2"/><line x1="52" y1="172" x2="52" y2="30" stroke="var(--ink2)" stroke-width="2"/><path class="gx-draw" d="M120 166 L190 26" fill="none" stroke="var(--blue)" stroke-width="4"/><path d="M120 166h70v-140" fill="none" stroke="var(--violet)" stroke-width="2" stroke-dasharray="5 4"/><circle cx="120" cy="166" r="6" fill="var(--red)"/><circle cx="190" cy="26" r="6" fill="var(--red)"/>'+GXTXT(117,188,"(2, 3)",11,"var(--red)")+GXTXT(192,20,"(6, 11)",11,"var(--red)")+GXTXT(155,158,"run 4",11,"var(--violet)")+GXTXT(209,96,"rise 8",11,"var(--violet)"),"The slope is 8/4 = 2. y increases by 2 for every 1-unit increase in x.")}
<h3>Parallel and perpendicular slopes</h3>
<p>Distinct nonvertical parallel lines have the <strong>same slope</strong>; their intercepts differ. Perpendicular nonvertical lines have slopes whose product is <span class="fx">−1</span>, so their slopes are negative reciprocals. A line with slope <span class="fx">2/3</span> is perpendicular to one with slope <span class="fx">−3/2</span>.</p>
<p>Special cases matter: a horizontal line has slope 0; a vertical line has undefined slope. A horizontal and a vertical line are perpendicular. The negative-reciprocal shortcut does not turn 0 into a number, so handle this pair by its geometry.</p>
<h3>Read the sign and units</h3>
<ul><li>Positive slope: the line rises from left to right.</li><li>Negative slope: it falls from left to right.</li><li>Zero slope: it is horizontal.</li><li>Undefined slope: it is vertical.</li></ul>
<p>In context, slope has units. If y is kilometres and x is hours, slope is kilometres per hour. The intercept describes y when <span class="fx">x = 0</span>, but may not be meaningful if zero is outside the situation's domain.</p>
<h3>Find a parallel line</h3>
<div class="eg"><div class="lab">EXAMPLE</div>A line parallel to <span class="fx">y = −3x + 5</span> passes through <span class="fx">(2, 1)</span>. Keep slope <span class="fx">−3</span>: <span class="fx">y − 1 = −3(x − 2)</span>, so <strong><span class="fx">y = −3x + 7</span></strong>.</div>
<div class="trap"><b>Sign trap:</b> a perpendicular slope to 4 is <span class="fx">−1/4</span>, not <span class="fx">1/4</span>. Take the reciprocal and change the sign.</div>
${QC("What is the slope through (1, 2) and (5, 10)?","2","(10 − 2)/(5 − 1) = 8/4 = 2.")}
${QC("What is the slope perpendicular to a line of slope 3? Enter a fraction.","-1/3","The negative reciprocal of 3 is −1/3.")}
`},
{id:"l3",t:"Circle equations & line-circle intersections",mins:16,h:`
<p>A circle is the set of all points a fixed distance <span class="fx">r</span> from a center <span class="fx">(h, k)</span>. Apply the distance formula to a point <span class="fx">(x, y)</span> on the circle and the center, then square both sides:</p>
<div class="fbox">(x − h)² + (y − k)² = r²</div>
<p>This is the <strong>standard form</strong> of a circle. Center coordinates appear with opposite signs inside the parentheses: <span class="fx">(x − 2)²</span> means the center's x-coordinate is 2; <span class="fx">(y + 1)² = (y − (−1))²</span> means its y-coordinate is −1.</p>
${GX("Circle centered at two comma negative one with a radius of five",'<line x1="42" y1="110" x2="378" y2="110" stroke="var(--ink2)" stroke-width="1.5"/><line x1="210" y1="190" x2="210" y2="24" stroke="var(--ink2)" stroke-width="1.5"/><circle cx="234" cy="122" r="60" fill="color-mix(in srgb,var(--blue) 7%,transparent)" stroke="var(--blue)" stroke-width="3"/><line class="gx-draw" x1="234" y1="122" x2="294" y2="122" stroke="var(--violet)" stroke-width="3"/><circle cx="234" cy="122" r="6" fill="var(--red)"/><circle class="gx-pulse" cx="294" cy="122" r="6" fill="var(--violet)"/>'+GXTXT(234,148,"center (2, −1)",11,"var(--red)")+GXTXT(264,110,"r = 5",11,"var(--violet)"),"The circle contains points 5 units from its center, so its equation is (x − 2)² + (y + 1)² = 25.")}
<h3>Read a circle from its equation</h3>
<div class="eg"><div class="lab">EXAMPLE</div>For <span class="fx">(x − 2)² + (y + 1)² = 25</span>, the center is <strong><span class="fx">(2, −1)</span></strong> and radius is <strong>5</strong>. The right side is r², so take its positive square root.</div>
<h3>Check a point</h3>
<p>Test whether <span class="fx">(6, 2)</span> lies on the circle: <span class="fx">(6 − 2)² + (2 + 1)² = 16 + 9 = 25</span>. Yes, it lies on the circle. A point inside gives a value less than r²; a point outside gives a value greater than r².</p>
<h3>Find where a line meets a circle</h3>
<div class="eg"><div class="lab">WORKED EXAMPLE</div>Find where <span class="fx">x² + y² = 25</span> meets <span class="fx">y = 3</span>. Substitute: <span class="fx">x² + 9 = 25</span>, so <span class="fx">x = −4</span> or <span class="fx">x = 4</span>. The points are <strong><span class="fx">(−4, 3)</span></strong> and <strong><span class="fx">(4, 3)</span></strong>. A tangent has one intersection; a line outside the circle has none.</div>
<p>For <span class="fx">x² + y² − 4x + 6y − 12 = 0</span>, group terms and complete the square: <span class="fx">(x − 2)² − 4 + (y + 3)² − 9 = 12</span>, so <span class="fx">(x − 2)² + (y + 3)² = 25</span>. The center is <span class="fx">(2, −3)</span> and radius 5. Adding 4 and 9 on the left requires adding their total, 13, on the right too.</p>
<div class="trap"><b>Parentheses sign:</b> from <span class="fx">(x + 4)²</span>, the center's x-coordinate is −4. Read it as <span class="fx">(x − h)²</span>.</div>
${QC("What is the radius of (x − 3)² + (y + 2)² = 49?","7","r² = 49, so the positive radius is 7.")}
${QC("How many points do y = 5 and x² + y² = 25 share? Enter 0, 1, or 2.","1","Substitute y = 5: x² + 25 = 25, so x = 0 and there is one point.")}
`}
]}, "nonlin");

more("infer",[
P("A sample is taken by inviting visitors to a sports team's fan page. Which is the main concern?",["The population is too small","Voluntary response and coverage bias","Random assignment","A small margin of error"],1,"Fans who visit the page and choose to respond may differ from the target population."),
N("A poll estimates 43% with a margin of error of 4 percentage points. What is the lower endpoint?","39","43 − 4 = 39%.")
],[P("A randomized experiment most directly strengthens which conclusion?",["The sample represents every country","The treatment caused a difference in the study","The margin of error is zero","No confounder can ever exist"],1,"Random assignment supports causal comparison, while broad generalization depends on recruitment and context."),N("A sample estimate is 58% with a margin of error of 2 percentage points. What is the upper endpoint?","60","58 + 2 = 60%.")],[C("Population vs sample","The population is the full target group; the sample is the group actually measured."),C("Random sampling","Helps with generalization when the sampling design is sound."),C("Random assignment","Helps with causal comparisons between assigned treatments."),C("Margin of error","Describes sampling uncertainty under a method; it does not cover every source of bias.")]);
more("nonlin",[
N("Solve 2/(x − 3) = 1. Enter x.","5","Restriction x ≠ 3. Multiply: 2 = x − 3, so x = 5."),
P("For (x² − 1)/(x − 1), which value is excluded?",["−1","0","1","2"],2,"The original denominator is zero at x = 1, even though a factor cancels after factoring."),
N("Solve √(x + 1) = 4. Enter x.","15","Square: x + 1 = 16, so x = 15; check √16 = 4.")
],[N("Solve √(x + 4) = x − 2. Enter the valid solution.","5","Domain requires x ≥ 2. Squaring gives candidates 0 and 5; only 5 works in the original."),P("How many real intersections can a line and a parabola have?",["Exactly one","At most two","Exactly two","Any number"],1,"Substitution gives a quadratic, or a lower-degree special case, so there are at most two real intersections.")],[C("Rational restrictions","Exclude values that make an original denominator zero, even if a factor later cancels."),C("Rational equations","List restrictions, clear denominators, solve, reject forbidden values, then check in the original."),C("Radical equations","Squaring can introduce candidates that fail the original equation; substitute every candidate back."),C("Nonlinear systems","Substitution turns a line-parabola system into an equation whose real roots are intersections.")]);
more("coordx",[
N("Find the distance between (0, 0) and (5, 12).","13","√(5² + 12²) = √169 = 13."),
N("What is the midpoint x-coordinate of (−4, 6) and (2, 0)?","-1","(−4 + 2)/2 = −1."),
N("Find the slope through (0, 1) and (3, 10).","3","(10 − 1)/(3 − 0) = 3.")
],[P("What is the center of (x + 3)² + (y − 2)² = 16?",["(3, 2)","(−3, 2)","(−3, −2)","(3, −2)"],1,"Standard form is (x − h)² + (y − k)² = r², so the center is (−3, 2)."),N("What is the radius of x² + y² = 36?","6","r² = 36, so the radius is 6.")],[C("Distance","Use the Pythagorean theorem on horizontal and vertical changes."),C("Midpoint","Average the x-coordinates and average the y-coordinates."),C("Parallel lines","Distinct parallel nonvertical lines have equal slopes."),C("Circle standard form","(x − h)² + (y − k)² = r² has center (h, k) and radius r.")]);

(function(){var style=document.createElement("style");style.textContent=`
.lesson{max-width:880px}
.lesson p,.player .pg p{font-size:17px;line-height:1.8}
.player .pg.lesson{max-width:900px}
.gx-viz{max-width:700px;margin:22px auto;padding:12px 14px 8px;border:1px solid var(--line);border-radius:18px;background:color-mix(in srgb,var(--blue) 4%,var(--paper));box-shadow:0 10px 30px rgba(20,36,70,.06)}
.gx-viz svg{display:block;width:100%;height:auto;min-height:190px}
.gx-viz figcaption{max-width:70ch;margin:5px auto 7px;text-align:center;color:var(--ink2);font-size:13px;line-height:1.55}
.gx-dot{transform-box:fill-box;transform-origin:center;animation:gx-pop .55s cubic-bezier(.2,.8,.2,1) both}
.gx-pop{animation:gx-pop .65s cubic-bezier(.2,.8,.2,1) both,gx-pulse 2.8s ease-in-out .8s infinite}
.gx-pulse{transform-box:fill-box;transform-origin:center;animation:gx-pulse 2.8s ease-in-out infinite}
.gx-draw{stroke-dasharray:700;stroke-dashoffset:700;animation:gx-draw 1.4s ease-out .15s forwards}
@keyframes gx-pop{0%{opacity:0;transform:scale(.25)}100%{opacity:1;transform:scale(1)}}
@keyframes gx-pulse{0%,100%{opacity:1}50%{opacity:.58}}
@keyframes gx-draw{to{stroke-dashoffset:0}}
@media(max-width:600px){.gx-viz{margin:16px 0;padding:7px}.gx-viz svg{min-height:150px}.gx-viz figcaption{font-size:12px}.lesson{max-width:100%}}
@media(prefers-reduced-motion:reduce){.gx-dot,.gx-pop,.gx-pulse,.gx-draw{animation:none!important;stroke-dashoffset:0!important;opacity:1!important}}
`;document.head.appendChild(style)})();
/* Deeper follow-up pages: additional worked cases, boundary conditions, and checks. */
function GXEXTEND(unitId,lessonId,minutes,html){
  var u=findUnit(unitId);if(!u)return;
  for(var i=0;i<u.lessons.length;i++)if(u.lessons[i].id===lessonId){
    u.lessons[i].h+=html;u.lessons[i].mins+=minutes;
    if(typeof LPC==="object"&&LPC)delete LPC[unitId+"/"+lessonId];
    return
  }
}
GXEXTEND("infer","l1",4,
  "<h3>Stratified samples and cluster samples</h3>"+
  "<p>In a <strong>stratified random sample</strong>, divide the population into groups, then randomly sample within each group. This ensures that each chosen group is represented. When estimating an overall average or percentage, account for differences in group sizes if the sampling fractions differ.</p>"+
  "<p>In a <strong>cluster sample</strong>, randomly choose whole groups, then survey all or some members of those groups. For example, choose several classes at random and survey their students. This can be easier to organize, but selected classes may differ from other classes.</p>"+
  "<div class='eg'><div class='lab'>COMPARE THE DESIGNS</div>A school has 600 ninth-graders and 400 tenth-graders. Randomly selecting 30 students from each grade is stratified sampling. Randomly selecting four classes and surveying their students is cluster sampling.</div>"+
  QC("A researcher randomly selects two classrooms and surveys all their students. Type cluster or stratified.","cluster","Whole groups (classrooms) were selected; that is cluster sampling."));
GXEXTEND("infer","l2",5,
  "<h3>Estimate how sample size affects the margin</h3>"+
  "<p>In a common simple-random-sample setting, the margin of error is approximately proportional to <span class='fx'>1/√n</span>. This rule assumes comparable sampling conditions and confidence level, and it ignores a finite-population correction.</p>"+
  "<div class='eg'><div class='lab'>WORKED ESTIMATE</div>A poll of 400 people has a margin of error of about 5 percentage points. If the sample grows to 1,600 under comparable conditions, the size is multiplied by 4. The margin is approximately multiplied by <span class='fx'>1/√4 = 1/2</span>, so it becomes about 2.5 points, not 1.25.</div>"+
  "<p>This estimate concerns sampling variability. It does not remove response bias or inaccurate answers. A large opt-in poll can still misrepresent the population if people who respond differ from people who do not.</p>"+
  "<h3>Separate percentage points from percent change</h3>"+
  "<p>If support rises from 40% to 50%, that is an increase of <strong>10 percentage points</strong>. Relative to the original 40%, it is a <strong>25% increase</strong>, because <span class='fx'>10 ÷ 40 = 0.25</span>.</p>"+
  QC("A comparable poll grows from 100 to 400 people. Does its usual sampling margin roughly double or halve? Type one.","halve","Quadrupling sample size roughly halves the margin in this common setting."));
GXEXTEND("infer","l3",5,
  "<h3>Treatment groups, controls, and blinding</h3>"+
  "<p>The <strong>treatment group</strong> receives the intervention being studied. A <strong>control group</strong> provides a comparison, such as usual care or a placebo when appropriate and ethical. Researchers compare outcomes using the same measurement rules and follow-up period.</p>"+
  "<p>When participants do not know which treatment they receive, expectations may have less influence on reported outcomes. Blinding the people measuring results can reduce some measurement bias. Blinding does not replace random assignment and is not suitable in every study.</p>"+
  "<div class='eg'><div class='lab'>EXAMPLE</div>Suppose students are randomly assigned to two study schedules. Both groups receive equal study time and the same quiz; only the schedule differs. If one group also receives more practice time, that extra difference could help explain an outcome gap.</div>"+
  "<h3>What random assignment cannot repair</h3>"+
  "<p>Random assignment supports a fair comparison within the experiment. It does not make a poorly measured outcome accurate, prevent every participant from dropping out, or make a volunteer sample representative of everyone. Keep the causal question and the generalization question separate.</p>"+
  QC("Name one condition to keep the same when comparing two study schedules.","quiz conditions","For example, use the same quiz, timing, and measurement rules in both groups."));
GXEXTEND("nonlin","l1",5,
  "<h3>Add rational expressions with different denominators</h3>"+
  "<p>Use a common denominator as you do with numerical fractions. Preserve every restriction from the original denominators, even if a factor later cancels.</p>"+
  "<div class='eg'><div class='lab'>WORKED EXAMPLE</div>Simplify <span class='fx'>1/(x − 2) + 2/(x + 2)</span>. The original denominators exclude <span class='fx'>x = 2</span> and <span class='fx'>x = −2</span>. Use <span class='fx'>(x − 2)(x + 2)</span>: <span class='fx'>[x + 2 + 2(x − 2)]/[(x − 2)(x + 2)] = (3x − 2)/(x² − 4)</span>. The restrictions remain <span class='fx'>x ≠ ±2</span>.</div>"+
  "<h3>Keep the original domain attached</h3>"+
  "<p><span class='fx'>(x² − 4)/(x − 2)</span> simplifies to <span class='fx'>x + 2</span> only when <span class='fx'>x ≠ 2</span>. The original expression is undefined at 2, while the simplified rule has a value there. Without the restriction, the two functions have different domains.</p>"+
  QC("For 1/(x − 3) + 1/(x + 3), which two values are excluded? Enter both.","3,-3","Each original denominator must be nonzero, so x cannot equal 3 or −3."));
GXEXTEND("nonlin","l2",5,
  "<h3>Reject a candidate outside the original domain</h3>"+
  "<div class='eg'><div class='lab'>WORKED EXAMPLE</div>Consider <span class='fx'>(x − 1)/(x − 1) = 0</span>. The original equation requires <span class='fx'>x ≠ 1</span>. For every allowed value, the left side equals 1, so there is no solution. Clearing the denominator gives the candidate <span class='fx'>x = 1</span>; reject it because it makes the original denominator zero.</div>"+
  "<h3>Check allowed candidates in the original</h3>"+
  "<div class='eg'><div class='lab'>WORKED EXAMPLE</div>Solve <span class='fx'>1/(x − 1) + 1/(x + 1) = 1</span>. Restrictions: <span class='fx'>x ≠ 1, −1</span>. Multiply by <span class='fx'>(x − 1)(x + 1)</span>: <span class='fx'>(x + 1) + (x − 1) = x² − 1</span>, so <span class='fx'>x² − 2x − 1 = 0</span>. The candidates are <span class='fx'>1 ± √2</span>; neither is restricted. Substitution into the original confirms both.</div>"+
  "<div class='trap'><b>Final check:</b> solving the cleared equation finds candidates. The original denominators decide which candidates are allowed.</div>"+
  QC("For (x − 4)/(x − 4) = 2, type none or the solution.","none","The domain excludes x = 4. At every allowed value, the left side is 1, not 2."));
GXEXTEND("nonlin","l3",5,
  "<h3>Check both sides before squaring</h3>"+
  "<p>For an equation <span class='fx'>√A = B</span>, the radicand requires <span class='fx'>A ≥ 0</span>, and the right side requires <span class='fx'>B ≥ 0</span>. Squaring removes the radical but can create candidates that fail the original equation.</p>"+
  "<div class='eg'><div class='lab'>WORKED EXAMPLE</div>Solve <span class='fx'>√(x + 5) = x − 1</span>. The conditions give <span class='fx'>x ≥ 1</span>. Squaring yields <span class='fx'>x + 5 = (x − 1)²</span>, or <span class='fx'>(x − 4)(x + 1) = 0</span>. The candidates are 4 and −1; the domain removes −1. Check 4: <span class='fx'>√9 = 3 = 4 − 1</span>, so the solution is <span class='fx'>x = 4</span>.</div>"+
  "<h3>Equations with two radicals</h3>"+
  "<p>Isolate one radical before squaring. If another radical remains, isolate it before squaring again. Each squaring step can add candidates, so substitute every final candidate into the original equation.</p>"+
  QC("Solve √(x + 2) = x. Enter the valid solution.","2","The domain requires x ≥ 0. Squaring gives candidates 2 and −1; only 2 works in the original."));
GXEXTEND("coordx","l1",5,
  "<h3>Recover a missing endpoint from the midpoint</h3>"+
  "<p>Double each midpoint coordinate to get the sum of the endpoint coordinates, then subtract the known endpoint. If the midpoint is <span class='fx'>(mₓ, mᵧ)</span> and one endpoint is <span class='fx'>(x₁, y₁)</span>, the other is <span class='fx'>(2mₓ − x₁, 2mᵧ − y₁)</span>.</p>"+
  "<div class='eg'><div class='lab'>WORKED EXAMPLE</div>The midpoint of <span class='fx'>(−3, 4)</span> and <span class='fx'>(x, y)</span> is <span class='fx'>(2, 1)</span>. Then <span class='fx'>x = 2(2) − (−3) = 7</span> and <span class='fx'>y = 2(1) − 4 = −2</span>. The missing endpoint is <span class='fx'>(7, −2)</span>.</div>"+
  "<h3>When the points line up</h3>"+
  "<p>If two points share a y-coordinate, their distance is the absolute difference of their x-coordinates. If they share an x-coordinate, use the absolute difference of their y-coordinates. These are the distance formula with one change equal to zero.</p>"+
  QC("The midpoint of (1, −2) and (x, 6) is (4, 2). Find x.","7","(1 + x)/2 = 4, so x = 7."));
GXEXTEND("coordx","l2",5,
  "<h3>Handle horizontal and vertical lines separately</h3>"+
  "<p>A horizontal line has equation <span class='fx'>y = c</span> and slope 0. A vertical line has equation <span class='fx'>x = c</span> and undefined slope because its run is zero. Distinct horizontal lines are parallel to each other; distinct vertical lines are parallel to each other. A horizontal and a vertical line are perpendicular.</p>"+
  "<h3>Write a perpendicular line through a point</h3>"+
  "<div class='eg'><div class='lab'>WORKED EXAMPLE</div>Find a line perpendicular to <span class='fx'>y = 2x + 1</span> through <span class='fx'>(4, 3)</span>. Its slope is the negative reciprocal, <span class='fx'>−1/2</span>. Use point-slope form: <span class='fx'>y − 3 = −(1/2)(x − 4)</span>, so <span class='fx'>y = −x/2 + 5</span>. Substituting <span class='fx'>(4, 3)</span> confirms that the point lies on the line.</div>"+
  "<div class='trap'><b>Special case:</b> the negative-reciprocal rule is for nonzero finite slopes. A horizontal line's perpendicular is vertical, and vice versa.</div>"+
  QC("What is the equation of the vertical line through (−3, 5)? Type the equation.","x=-3","A vertical line keeps x constant, so x = −3."));
GXEXTEND("coordx","l3",5,
  "<h3>Complete the square in both coordinates</h3>"+
  "<div class='eg'><div class='lab'>WORKED EXAMPLE</div>Rewrite <span class='fx'>x² + y² + 6x − 2y − 6 = 0</span> in circle form. Group: <span class='fx'>(x² + 6x) + (y² − 2y) = 6</span>. Add 9 and 1 to complete the squares, adding 10 to both sides: <span class='fx'>(x + 3)² + (y − 1)² = 16</span>. The center is <span class='fx'>(−3, 1)</span> and the radius is 4.</div>"+
  "<h3>Count intersections by substitution</h3>"+
  "<p>For <span class='fx'>x² + y² = 25</span> and a horizontal line <span class='fx'>y = c</span>, substitution gives <span class='fx'>x² = 25 − c²</span>. If <span class='fx'>|c| &lt; 5</span>, there are two intersections; if <span class='fx'>|c| = 5</span>, the line is tangent; if <span class='fx'>|c| &gt; 5</span>, there are no real intersections.</p>"+
  "<div class='eg'><div class='lab'>CHECK THE CASES</div><span class='fx'>y = 4</span> gives <span class='fx'>x = ±3</span> (two points); <span class='fx'>y = 5</span> gives <span class='fx'>x = 0</span> (one point); <span class='fx'>y = 6</span> gives <span class='fx'>x² = −11</span> (no real points).</div>"+
  QC("How many points do y = −5 and x² + y² = 25 share? Enter 0, 1, or 2.","1","Substitution gives x² = 0, so there is one point."));

