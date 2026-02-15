import * as THREE from 'three';
import { addBox, addCyl } from './helpers';
import {
  M,
  matSkin,
  matJacket,
  matJacketAccent,
  matGlowCyan,
  matGlowPurple,
  matPants,
  matPantsStripe,
  matHair,
  matHairTip,
  matBoot,
  matBootAccent,
  matGold,
  matGunMetal,
  matGunGlow,
  matGunGrip,
  matHeadphone,
  matHeadphoneGlow,
  matEye,
  matEyeIris,
} from './materials';

export function createPlayer(scene: THREE.Scene): { player: THREE.Group; gunGroup: THREE.Group } {
  const player = new THREE.Group();
  player.position.set(5, 0, 13);

  /* BOOTS */
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-.15, .65, 0);
  addCyl(.095, .085, .32, 7, matPants, 0, -.17, 0, leftLegPivot);
  addBox(.12, .08, .12, matJacket, 0, -.33, .02, leftLegPivot);
  addCyl(.085, .08, .3, 7, matPants, 0, -.48, 0, leftLegPivot);
  addBox(.015, .6, .01, matPantsStripe, -.09, -.33, .04, leftLegPivot);
  addBox(.14, .14, .22, matBoot, 0, -.7, .01, leftLegPivot);
  addBox(.15, .04, .24, matBoot, 0, -.73, .02, leftLegPivot);
  addBox(.12, .02, .06, matBootAccent, 0, -.64, .1, leftLegPivot);
  addBox(.12, .02, .04, matBootAccent, 0, -.68, .1, leftLegPivot);
  addBox(.04, .06, .02, matGold, 0, -.62, .12, leftLegPivot);
  leftLegPivot.name = 'leftLeg';
  player.add(leftLegPivot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(.15, .65, 0);
  addCyl(.095, .085, .32, 7, matPants, 0, -.17, 0, rightLegPivot);
  addBox(.12, .08, .12, matJacket, 0, -.33, .02, rightLegPivot);
  addCyl(.085, .08, .3, 7, matPants, 0, -.48, 0, rightLegPivot);
  addBox(.015, .6, .01, matPantsStripe, .09, -.33, .04, rightLegPivot);
  addBox(.14, .14, .22, matBoot, 0, -.7, .01, rightLegPivot);
  addBox(.15, .04, .24, matBoot, 0, -.73, .02, rightLegPivot);
  addBox(.12, .02, .06, matBootAccent, 0, -.64, .1, rightLegPivot);
  addBox(.12, .02, .04, matBootAccent, 0, -.68, .1, rightLegPivot);
  addBox(.04, .06, .02, matGold, 0, -.62, .12, rightLegPivot);
  rightLegPivot.name = 'rightLeg';
  player.add(rightLegPivot);

  /* TORSO */
  addBox(.4, .52, .24, matJacket, 0, 1.16, 0, player);
  addBox(.36, .1, .2, matJacket, 0, 1.44, 0, player);
  addBox(.32, .06, .18, matJacketAccent, 0, 1.48, 0, player);
  addBox(.02, .5, .01, matGlowCyan, 0, 1.16, .13, player);
  const line1 = addBox(.25, .015, .01, matGlowCyan, -.02, 1.28, .13, player);
  line1.rotation.z = .35;
  const line2 = addBox(.2, .015, .01, matGlowCyan, .04, 1.12, .13, player);
  line2.rotation.z = -.25;
  const line3 = addBox(.15, .015, .01, matGlowPurple, .08, 1.22, .13, player);
  line3.rotation.z = .5;
  const emblem = new THREE.Mesh(new THREE.CircleGeometry(.06, 6), matGlowCyan);
  emblem.position.set(0, 1.3, .13);
  player.add(emblem);
  emblem.name = 'emblem';
  addBox(.12, .06, .14, matJacketAccent, -.23, 1.38, .0, player);
  addBox(.12, .06, .14, matJacketAccent, .23, 1.38, .0, player);
  addBox(.3, .015, .01, matGlowPurple, 0, 1.25, -.13, player);
  const backLine = addBox(.2, .015, .01, matGlowCyan, 0, 1.15, -.13, player);
  backLine.rotation.z = .2;
  addBox(.42, .06, .26, matJacket, 0, .92, 0, player);
  addBox(.06, .06, .04, matGold, 0, .92, .14, player);
  addBox(.44, .02, .27, matGlowPurple, 0, .89, 0, player);
  addBox(.08, .06, .06, matJacket, -.18, .92, .12, player);
  addBox(.08, .06, .06, matJacket, .18, .92, .12, player);

  /* LEFT ARM */
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-.27, 1.3, 0);
  addCyl(.065, .06, .2, 7, matJacket, 0, -.1, 0, leftArmPivot);
  addBox(.04, .02, .08, matJacketAccent, 0, -.02, 0, leftArmPivot);
  addCyl(.055, .05, .28, 7, matSkin, 0, -.32, 0, leftArmPivot);
  addBox(.065, .015, .065, matGlowPurple, 0, -.22, 0, leftArmPivot);
  addBox(.065, .015, .065, matGlowPurple, 0, -.28, 0, leftArmPivot);
  addBox(.065, .08, .065, matJacket, 0, -.48, 0, leftArmPivot);
  addBox(.07, .015, .01, matGlowCyan, 0, -.44, .035, leftArmPivot);
  const lHand = new THREE.Mesh(new THREE.SphereGeometry(.04, 6, 6), matSkin);
  lHand.position.set(0, -.53, 0);
  leftArmPivot.add(lHand);
  leftArmPivot.name = 'leftArm';
  player.add(leftArmPivot);

  /* RIGHT ARM + GUN */
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(.27, 1.3, 0);
  addCyl(.065, .06, .2, 7, matJacket, 0, -.1, 0, rightArmPivot);
  addBox(.04, .02, .08, matJacketAccent, 0, -.02, 0, rightArmPivot);
  addCyl(.055, .05, .28, 7, matSkin, 0, -.32, 0, rightArmPivot);
  addBox(.065, .015, .065, matGlowPurple, 0, -.22, 0, rightArmPivot);
  addBox(.065, .015, .065, matGlowPurple, 0, -.28, 0, rightArmPivot);
  addBox(.065, .08, .065, matJacket, 0, -.48, 0, rightArmPivot);
  addBox(.07, .015, .01, matGlowCyan, 0, -.44, .035, rightArmPivot);
  const rHand = new THREE.Mesh(new THREE.SphereGeometry(.04, 6, 6), matSkin);
  rHand.position.set(0, -.53, 0);
  rightArmPivot.add(rHand);

  /* GUN */
  const gunGroup = new THREE.Group();
  addBox(.045, .05, .55, matGunMetal, 0, 0, .28, gunGroup);
  addCyl(.03, .02, .08, 6, matGunMetal, 0, 0, .58, gunGroup);
  gunGroup.children[gunGroup.children.length - 1].rotation.x = Math.PI / 2;
  addBox(.005, .02, .5, matGunGlow, .025, -.015, .28, gunGroup);
  addBox(.005, .02, .5, matGunGlow, -.025, -.015, .28, gunGroup);
  const muzzle = new THREE.Mesh(new THREE.TorusGeometry(.03, .008, 6, 12), matGunGlow);
  muzzle.position.set(0, 0, .57);
  gunGroup.add(muzzle);
  muzzle.name = 'muzzleGlow';
  addBox(.02, .02, .35, matGunMetal, 0, .04, .2, gunGroup);
  addBox(.035, .04, .08, matGunMetal, 0, .06, .15, gunGroup);
  addBox(.03, .05, .02, matGunMetal, 0, .08, .18, gunGroup);
  addBox(.025, .04, .005, matGunGlow, 0, .08, .17, gunGroup);
  addBox(.04, .12, .06, matGunMetal, 0, -.08, .1, gunGroup);
  addBox(.035, .015, .05, matGunGlow, 0, -.02, .1, gunGroup);
  addBox(.06, .07, .15, matGunMetal, 0, -.01, .05, gunGroup);
  addBox(.05, .03, .06, matGunMetal, 0, -.05, 0, gunGroup);
  const grip = addBox(.04, .1, .06, matGunGrip, 0, -.1, -.02, gunGroup);
  grip.rotation.x = .2;
  addBox(.035, .008, .01, M(0xBB7711, .6, .1), 0, -.08, -.05, gunGroup);
  addBox(.035, .008, .01, M(0xBB7711, .6, .1), 0, -.1, -.05, gunGroup);
  addBox(.035, .008, .01, M(0xBB7711, .6, .1), 0, -.12, -.05, gunGroup);
  addBox(.04, .06, .12, matGunMetal, 0, .0, -.08, gunGroup);
  addBox(.045, .065, .04, matGunMetal, 0, .0, -.15, gunGroup);
  addBox(.04, .015, .05, matGunGlow, 0, -.02, -.12, gunGroup);
  addBox(.05, .015, .01, matGunGlow, 0, -.03, .35, gunGroup);
  addBox(.05, .015, .01, matGunGlow, 0, -.03, .42, gunGroup);
  gunGroup.position.set(.02, -.45, .15);
  gunGroup.rotation.x = -.1;
  rightArmPivot.add(gunGroup);
  rightArmPivot.name = 'rightArm';
  player.add(rightArmPivot);

  /* NECK */
  addCyl(.06, .065, .1, 7, matSkin, 0, 1.46, 0, player);

  /* HEAD */
  const head = new THREE.Mesh(new THREE.SphereGeometry(.16, 12, 10), matSkin);
  head.position.set(0, 1.62, 0);
  head.scale.y = 1.08;
  player.add(head);

  /* HAIR */
  const hairBase = new THREE.Mesh(new THREE.SphereGeometry(.17, 10, 8), matHair);
  hairBase.position.set(0, 1.68, -.02);
  hairBase.scale.set(1.05, .65, 1.1);
  player.add(hairBase);
  const spike1 = new THREE.Mesh(new THREE.ConeGeometry(.04, .2, 5), matHair);
  spike1.position.set(.06, 1.75, .1);
  spike1.rotation.z = -.4;
  spike1.rotation.x = -.6;
  player.add(spike1);
  const spike2 = new THREE.Mesh(new THREE.ConeGeometry(.035, .18, 5), matHairTip);
  spike2.position.set(-.02, 1.76, .09);
  spike2.rotation.z = .2;
  spike2.rotation.x = -.5;
  player.add(spike2);
  const spike3 = new THREE.Mesh(new THREE.ConeGeometry(.03, .15, 5), matHairTip);
  spike3.position.set(.1, 1.73, .06);
  spike3.rotation.z = -.6;
  spike3.rotation.x = -.3;
  player.add(spike3);
  const spikeUp1 = new THREE.Mesh(new THREE.ConeGeometry(.04, .22, 5), matHair);
  spikeUp1.position.set(0, 1.82, -.02);
  spikeUp1.rotation.z = .1;
  player.add(spikeUp1);
  const spikeUp2 = new THREE.Mesh(new THREE.ConeGeometry(.035, .18, 5), matHairTip);
  spikeUp2.position.set(-.06, 1.8, -.03);
  spikeUp2.rotation.z = .3;
  player.add(spikeUp2);
  const spikeUp3 = new THREE.Mesh(new THREE.ConeGeometry(.03, .16, 5), matHair);
  spikeUp3.position.set(.07, 1.79, -.01);
  spikeUp3.rotation.z = -.25;
  player.add(spikeUp3);
  const spikeBack1 = new THREE.Mesh(new THREE.ConeGeometry(.04, .25, 5), matHair);
  spikeBack1.position.set(0, 1.7, -.15);
  spikeBack1.rotation.x = .8;
  player.add(spikeBack1);
  const spikeBack2 = new THREE.Mesh(new THREE.ConeGeometry(.035, .2, 5), matHairTip);
  spikeBack2.position.set(-.06, 1.68, -.14);
  spikeBack2.rotation.x = .7;
  spikeBack2.rotation.z = .2;
  player.add(spikeBack2);
  const spikeBack3 = new THREE.Mesh(new THREE.ConeGeometry(.035, .22, 5), matHairTip);
  spikeBack3.position.set(.06, 1.68, -.13);
  spikeBack3.rotation.x = .6;
  spikeBack3.rotation.z = -.15;
  player.add(spikeBack3);
  const hairSideL = new THREE.Mesh(new THREE.SphereGeometry(.1, 7, 6), matHair);
  hairSideL.position.set(-.14, 1.66, -.02);
  hairSideL.scale.set(.6, .7, .8);
  player.add(hairSideL);
  const hairSideR = new THREE.Mesh(new THREE.SphereGeometry(.1, 7, 6), matHair);
  hairSideR.position.set(.14, 1.66, -.02);
  hairSideR.scale.set(.6, .7, .8);
  player.add(hairSideR);

  /* HEADPHONES */
  const hbCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-.19, 1.62, 0),
    new THREE.Vector3(-.15, 1.82, 0),
    new THREE.Vector3(0, 1.88, 0),
    new THREE.Vector3(.15, 1.82, 0),
    new THREE.Vector3(.19, 1.62, 0),
  ]);
  const headband = new THREE.Mesh(new THREE.TubeGeometry(hbCurve, 16, .018, 6, false), matHeadphone);
  player.add(headband);
  const cupL = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .04, 10), matHeadphone);
  cupL.position.set(-.195, 1.62, 0);
  cupL.rotation.z = Math.PI / 2;
  player.add(cupL);
  const cupLGlow = new THREE.Mesh(new THREE.TorusGeometry(.055, .01, 6, 14), matHeadphoneGlow);
  cupLGlow.position.set(-.215, 1.62, 0);
  cupLGlow.rotation.y = Math.PI / 2;
  player.add(cupLGlow);
  cupLGlow.name = 'hpGlowL';
  const padL = new THREE.Mesh(new THREE.CylinderGeometry(.055, .055, .015, 10), M(0x333344, .5, .3));
  padL.position.set(-.175, 1.62, 0);
  padL.rotation.z = Math.PI / 2;
  player.add(padL);
  const cupR = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, .04, 10), matHeadphone);
  cupR.position.set(.195, 1.62, 0);
  cupR.rotation.z = Math.PI / 2;
  player.add(cupR);
  const cupRGlow = new THREE.Mesh(new THREE.TorusGeometry(.055, .01, 6, 14), matHeadphoneGlow);
  cupRGlow.position.set(.215, 1.62, 0);
  cupRGlow.rotation.y = Math.PI / 2;
  player.add(cupRGlow);
  cupRGlow.name = 'hpGlowR';
  const padR = new THREE.Mesh(new THREE.CylinderGeometry(.055, .055, .015, 10), M(0x333344, .5, .3));
  padR.position.set(.175, 1.62, 0);
  padR.rotation.z = Math.PI / 2;
  player.add(padR);

  /* FACE */
  const eyeWhiteL = new THREE.Mesh(new THREE.SphereGeometry(.035, 7, 7), M(0xFFFFF5, .3, .05));
  eyeWhiteL.position.set(-.055, 1.62, .14);
  eyeWhiteL.scale.set(1, 1.1, .6);
  player.add(eyeWhiteL);
  const eyeWhiteR = new THREE.Mesh(new THREE.SphereGeometry(.035, 7, 7), M(0xFFFFF5, .3, .05));
  eyeWhiteR.position.set(.055, 1.62, .14);
  eyeWhiteR.scale.set(1, 1.1, .6);
  player.add(eyeWhiteR);
  const irisL = new THREE.Mesh(new THREE.SphereGeometry(.022, 6, 6), matEyeIris);
  irisL.position.set(-.055, 1.62, .16);
  player.add(irisL);
  const irisR = new THREE.Mesh(new THREE.SphereGeometry(.022, 6, 6), matEyeIris);
  irisR.position.set(.055, 1.62, .16);
  player.add(irisR);
  const pupilL = new THREE.Mesh(new THREE.SphereGeometry(.012, 5, 5), matEye);
  pupilL.position.set(-.055, 1.62, .17);
  player.add(pupilL);
  const pupilR = new THREE.Mesh(new THREE.SphereGeometry(.012, 5, 5), matEye);
  pupilR.position.set(.055, 1.62, .17);
  player.add(pupilR);
  const browL = addBox(.07, .02, .025, matHair, -.055, 1.67, .13, player);
  browL.rotation.z = .15;
  const browR = addBox(.07, .02, .025, matHair, .055, 1.67, .13, player);
  browR.rotation.z = -.15;
  addBox(.03, .008, .01, matGlowPurple, -.06, 1.58, .15, player);
  addBox(.03, .008, .01, matGlowPurple, .06, 1.58, .15, player);
  const nose = new THREE.Mesh(new THREE.BoxGeometry(.03, .04, .025), matSkin);
  nose.position.set(0, 1.58, .155);
  player.add(nose);
  const mouthLine = addBox(.04, .008, .01, M(0x9B5533, .5, .05), 0, 1.54, .155, player);
  mouthLine.rotation.z = -.08;
  const chin = new THREE.Mesh(new THREE.SphereGeometry(.04, 6, 5), matSkin);
  chin.position.set(0, 1.5, .08);
  chin.scale.set(1, .6, 1);
  player.add(chin);
  const earL = new THREE.Mesh(new THREE.SphereGeometry(.03, 5, 5), matSkin);
  earL.position.set(-.17, 1.62, 0);
  player.add(earL);
  const earR = new THREE.Mesh(new THREE.SphereGeometry(.03, 5, 5), matSkin);
  earR.position.set(.17, 1.62, 0);
  player.add(earR);

  /* GLOW AURA */
  const playerGlow = new THREE.PointLight(0x6633FF, 3, 3);
  playerGlow.position.set(0, 1.2, 0);
  player.add(playerGlow);

  player.traverse((c: THREE.Object3D) => { c.castShadow = true; });
  scene.add(player);

  return { player, gunGroup };
}
