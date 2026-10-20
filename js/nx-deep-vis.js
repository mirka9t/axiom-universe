/* =====================================================================
   AXIOM NEXUS — where each interactive illustration appears
   nxVis(lesson, [widgets]) adds a "See it in action" section to that
   lesson (in the paged player, the reader and the Textbook).
   "tracer#2" picks program 2 of the code tracer.
   ===================================================================== */
(function(){var M={
 /* physics */
 "ph-motion/l1":["motion"],"ph-motion/l2":["forces"],
 "ph-energy/l1":["energy"],"ph-energy/l2":["wave","circuit"],
 "ph-measuring/l2":["motion"],"ph-measuring/l3":["motion"],
 "ph-forces-energy/l1":["forces"],"ph-forces-energy/l2":["forces"],"ph-forces-energy/l3":["energy","projectile"],
 "ph-momentum-waves/l1":["momentum"],"ph-momentum-waves/l2":["wave"],"ph-momentum-waves/l3":["circuit"],
 "ph-thermal-fields/l1":["states"],"ph-thermal-fields/l3":["wave"],
 /* chemistry */
 "ch-atoms/l1":["atom"],"ch-atoms/l2":["atom"],
 "ch-react/l1":["bond"],"ch-react/l2":["balance","ph"],
 "ch-electrons-periods/l1":["atom"],"ch-electrons-periods/l2":["atom"],"ch-electrons-periods/l3":["atom"],
 "ch-bonding-materials/l1":["bond"],"ch-bonding-materials/l2":["bond"],"ch-bonding-materials/l3":["states"],
 "ch-reactions-quantities/l1":["balance"],"ch-reactions-quantities/l2":["balance"],"ch-reactions-quantities/l3":["ph"],
 "ch-rates-redox-organic/l1":["rate"],
 /* biology */
 "bi-cell/l1":["cell"],"bi-cell/l2":["photo"],
 "bi-gene/l1":["dna"],"bi-gene/l2":["selection"],
 "bi-molecules-membranes/l2":["diffusion"],"bi-molecules-membranes/l3":["photo"],
 "bi-genetics-development/l1":["dna"],"bi-genetics-development/l2":["dna"],"bi-genetics-development/l3":["mitosis"],
 "bi-evolution-ecology/l1":["selection"],"bi-evolution-ecology/l2":["foodweb"],
 /* psychology */
 "ps-intro/l1":["correlation"],
 "ps-memory/l1":["memorymodel"],"ps-memory/l2":["forgetting"],"ps-memory/l3":["forgetting"],
 "ps-stress/l1":["breathe"],"ps-stress/l2":["breathe"],
 "ps-bias/l1":["stroop"],
 "ps-learning-development/l1":["conditioning"],"ps-learning-development/l2":["memorymodel"],
 "ps-brain-senses-sleep/l1":["neuron"],"ps-brain-senses-sleep/l2":["illusion","stroop"],"ps-brain-senses-sleep/l3":["sleep"],
 "ps-social-wellbeing/l2":["breathe"],"ps-social-wellbeing/l3":["misleadgraph"],
 "ps-research-evidence/l1":["sampling"],"ps-research-evidence/l2":["correlation"],
 /* philosophy */
 "ph-logic/l1":["argument"],"ph-logic/l2":["argument"],
 "ph-ethics/l1":["trolley"],"ph-ethics/l2":["trolley"],
 "ph-know/l1":["cave"],
 /* SAT English */
 "rw-bound/l1":["punct"],"rw-bound/l2":["punct"],"rw-bound/l3":["punct"],
 "rw-expr/l1":["transition"],"rw-evid/l2":["misleadgraph"],
 /* IELTS */
 "ie-lr/l1":["ieltsband"],"ie-lr/l2":["ieltsband"],"ie-ws/l1":["peel"],"ie-ws/l2":["cuecard"],
 /* research & media */
 "rs-method/l2":["sampling","correlation"],
 "md-news/l2":["sift"],"md-ads/l1":["misleadgraph"],"md-ads/l2":["feed"],
 /* python, AI, safety */
 "py-basics/l1":["tracer#0"],"py-basics/l2":["tracer#2","tracer#1"],"py-data/l1":["tracer#1"],"py-data/l2":["tracer#3"],
 "ai-ml/l1":["perceptron"],"ai-ml/l2":["perceptron","tokens"],
 "sf-acct/l1":["password"],"sf-acct/l2":["caesar"],"sf-scam/l1":["phish"],
 /* mathematics */
 "lines/l1":["slope"],"lines/l2":["slope"],"linmod/m1":["slope"],"coordx/l2":["slope"],
 "data/l4":["correlation"],"datax/d2":["correlation"],"datax/d3":["correlation"],
 "data/l6":["sampling"],"infer/l1":["sampling"],"infer/l2":["sampling"],"data/l9":["misleadgraph"],
 "prob/l1":["dice"],"prob/l3":["dice"],"probx/pr1":["dice"],
 "trig/l2":["unitcircle"],"trig/l4":["unitcircle"],"simx/s4":["unitcircle"]
};for(var k in M)nxVis(k,M[k])})();
