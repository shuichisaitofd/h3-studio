(()=>{
const KEY='h3MobileLoraLibraryV1';
const extras=[
 {id:'veda-mystic-xxx-mmh3-v5',name:'MysticXXX MMH3 V5',filename:'MysticXXX_MMH3-V5.safetensors',originalFilename:'MysticXXX_MMH3-V5.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-nipplesuck-k3nk',name:'Nipple Suck k3nk',filename:'h3-nipplesuck-step00007000-k3nk.safetensors',originalFilename:'h3-nipplesuck-step00007000-k3nk.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-jav-voice',name:'MiniMax JAV Voice',filename:'minimax-jav-voice.safetensors',originalFilename:'minimax-jav-voice.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-hm-pussy-v2',name:'HM Pussy V2',filename:'HMPussyV2.safetensors',originalFilename:'HMPussyV2.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-rough-sex',name:'Rough Sex',filename:'Rough.Sex.safetensors',originalFilename:'Rough.Sex.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-h3-speed-slider-1-1',name:'H3 Speed Slider 1.1',filename:'H3_speed_slider_1.1.safetensors',originalFilename:'H3_speed_slider_1.1.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-hmnsfw-extreme-realism',name:'HMNSFW Extreme Realism',filename:'HMNSFW-Extreme-Realism.safetensors',originalFilename:'HMNSFW-Extreme-Realism.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-h3-cunnilingus-k3nk',name:'H3 Cunnilingus (k3nk)',filename:'h3-cunnilingus-step16000-k3nk-r16-k3nk.safetensors',originalFilename:'h3-cunnilingus-step16000-k3nk-r16-k3nk.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-cxy-kiss-v03',name:'CXY Kiss v03',filename:'cxy_kiss_v03_000002000.safetensors',originalFilename:'cxy_kiss_v03_000002000.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-anal-minimax-v1',name:'Anal Minimax v1',filename:'analMinimax_v1.safetensors',originalFilename:'analMinimax_v1.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-h3-vbvr-pro-v2',name:'H3 VBVR Pro V2',filename:'H3_VBVR_Pro-V2.safetensors',originalFilename:'H3_VBVR_Pro-V2.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-cinema-mh3-v02',name:'Cinema MH3 V02',filename:'Cinema-MH3-V02_000010000.safetensors',originalFilename:'Cinema-MH3-V02_000010000.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-eros-animensfw',name:'Eros Anime NSFW',filename:'Eros_AnimeNSFW.safetensors',originalFilename:'Eros_AnimeNSFW.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-eros-assjiggle',name:'Eros Ass Jiggle',filename:'Eros_AssJiggle.safetensors',originalFilename:'Eros_AssJiggle.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-eros-cummerge',name:'Eros Cum Merge',filename:'Eros_CumMerge.safetensors',originalFilename:'Eros_CumMerge.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-eros-finalcut',name:'Eros Final Cut',filename:'Eros_FinalCut.safetensors',originalFilename:'Eros_FinalCut.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-eros-motionbooster-v2',name:'Eros Motion Booster V2',filename:'Eros_MotionBooster_V2.safetensors',originalFilename:'Eros_MotionBooster_V2.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-eros-plora',name:'Eros PLoRA',filename:'Eros_PLoRA.safetensors',originalFilename:'Eros_PLoRA.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-eros-silveranel-warmup',name:'Eros Silver Anel Warmup',filename:'Eros_SilverAnel_Warmup.safetensors',originalFilename:'Eros_SilverAnel_Warmup.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-eros-slopbounce',name:'Eros Slop Bounce',filename:'Eros_SlopBounce.safetensors',originalFilename:'Eros_SlopBounce.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-pornmaster-fast-motion-slider-v1',name:'PornMaster MMH3 Fast Motion Slider V1',filename:'PornMaster_MMH3_Fast_motion_slider_V1_000000060.safetensors',originalFilename:'PornMaster_MMH3_Fast_motion_slider_V1_000000060.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-h3-base-dildo-v1',name:'H3 Base Dildo v1.0',filename:'h3_base_dildo_v1.0_9250.safetensors',originalFilename:'h3_base_dildo_v1.0_9250.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-mm-h3-dildo-ride',name:'MM-H3 Dildo Ride',filename:'MM-H3.2520-.2520Dildo.2520Ride.safetensors',originalFilename:'MM-H3.2520-.2520Dildo.2520Ride.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-eros-nsfwunlocked3',name:'Eros NSFW Unlocked 3',filename:'NSFWunlocked3_e995_r12.safetensors',originalFilename:'NSFWunlocked3_e995_r12.safetensors',sha256:'',defaultStrength:0.6},
 {id:'veda-eros-vbvr',name:'Eros VBVR',filename:'VBVR_e995_r48.safetensors',originalFilename:'VBVR_e995_r48.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-eros-breastplay',name:'Eros Breast Play',filename:'breastplay_e995_r8.safetensors',originalFilename:'breastplay_e995_r8.safetensors',sha256:'',defaultStrength:0.7},
 {id:'veda-eros-female-masturbation',name:'Eros Female Masturbation',filename:'female_masturbation_e995_r8.safetensors',originalFilename:'female_masturbation_e995_r8.safetensors',sha256:'',defaultStrength:0.7},
 {id:'veda-eros-lactation',name:'Eros Lactation',filename:'lactation-minimax_h3-v1.e02850_rank6.safetensors',originalFilename:'lactation-minimax_h3-v1.e02850_rank6.safetensors',sha256:'',defaultStrength:0.8},
 {id:'veda-eros-missionary',name:'Eros Missionary',filename:'missionary_e995_r8.safetensors',originalFilename:'missionary_e995_r8.safetensors',sha256:'',defaultStrength:0.8},
 {id:'veda-eros-skinny-fat',name:'Eros Skinny-Fat Slider',filename:'skinny-fat_slider_e995_r10.safetensors',originalFilename:'skinny-fat_slider_e995_r10.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-eros-slop-twerk',name:'Eros Slop Twerk',filename:'slop_twerk_e995_r8.safetensors',originalFilename:'slop_twerk_e995_r8.safetensors',sha256:'',defaultStrength:1},
 {id:'veda-eros-smooth-slowmotion',name:'Eros Smooth Slowmotion',filename:'smooth_slowmotion_e995_r8.safetensors',originalFilename:'smooth_slowmotion_e995_r8.safetensors',sha256:'',defaultStrength:0.6},
 {id:'veda-eros-synth-pussy',name:'Eros Synth Pussy',filename:'synth_pussy_e995_r8.safetensors',originalFilename:'synth_pussy_e995_r8.safetensors',sha256:'',defaultStrength:0.7},
 {id:'veda-eros-throatfuck',name:'Eros Throatfuck',filename:'throatfuck_e995_r11.safetensors',originalFilename:'throatfuck_e995_r11.safetensors',sha256:'',defaultStrength:0.6},
 {id:'veda-eros-titfuck101',name:'Eros Titfuck101',filename:'titfuck101_e995_r8.safetensors',originalFilename:'titfuck101_e995_r8.safetensors',sha256:'',defaultStrength:0.8},
 {id:'veda-eros-tongue-kiss-merge',name:'Eros Tongue Kiss Merge',filename:'tongue_kiss_merge_e995_r8.safetensors',originalFilename:'tongue_kiss_merge_e995_r8.safetensors',sha256:'',defaultStrength:0.6}
];
try{
  let lib=JSON.parse(localStorage.getItem(KEY)||'[]');
  const GONE=['Cumshot_HM_v1.safetensors','HMNSFW-AIO-V2.5.safetensors','cxy_kiss_lora_h3_v02_step1200.safetensors','cxy_kiss_v3_000002200.safetensors'];
  if(Array.isArray(lib)){
    lib=lib.filter(item=>!(item&&GONE.includes(item.filename)));
    for(const e of extras) if(!lib.some(item=>item&&item.filename===e.filename)) lib.push(e);
    localStorage.setItem(KEY,JSON.stringify(lib));
  }
}catch(e){}
})();
