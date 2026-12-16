import React, { useMemo, useRef, useState, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Html, Sparkles, RoundedBox, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { Gift, Heart, Camera, Cake, Music2, Volume2, VolumeX, X, ArrowRight, Stars } from 'lucide-react';
import './style.css';

function Balloon({ position, color, scale=1 }) {
  const ref = useRef();
  useFrame(({ clock }) => { if (ref.current) ref.current.position.y = position[1] + Math.sin(clock.elapsedTime * 1.4 + position[0]) * .12; });
  return <group ref={ref} position={position} scale={scale}>
    <mesh><sphereGeometry args={[.27,.32,.32]} /><meshStandardMaterial color={color} roughness={.25} metalness={.08} /></mesh>
    <mesh position={[0,-.31,0]}><coneGeometry args={[.045,.11,8]} /><meshStandardMaterial color={color} /></mesh>
    <mesh position={[0,-.68,0]}><cylinderGeometry args={[.003,.003,.65,5]} /><meshStandardMaterial color="#c6a9bc" /></mesh>
  </group>;
}
function GiftBox({ position, color, ribbon, onClick, scale=1 }) {
  return <group position={position} scale={scale} onClick={(e)=>{e.stopPropagation();onClick();}}>
    <RoundedBox args={[.72,.58,.62]} radius={.07} smoothness={3} castShadow><meshStandardMaterial color={color} roughness={.42}/></RoundedBox>
    <mesh position={[0,.31,0]}><boxGeometry args={[.78,.12,.68]}/><meshStandardMaterial color={color} roughness={.38}/></mesh>
    <mesh position={[0,.02,.316]}><boxGeometry args={[.12,.61,.018]}/><meshStandardMaterial color={ribbon} metalness={.35} roughness={.25}/></mesh>
    <mesh position={[0,.38,0]} rotation={[0,0,.2]}><torusGeometry args={[.16,.035,8,24,Math.PI]}/><meshStandardMaterial color={ribbon} metalness={.3}/></mesh>
    <mesh position={[0,.38,0]} rotation={[0,0,Math.PI-.2]}><torusGeometry args={[.16,.035,8,24,Math.PI]}/><meshStandardMaterial color={ribbon} metalness={.3}/></mesh>
  </group>;
}
function Character() {
  return <group position={[0,-1.12,.25]}>
    {/* soft stylised cartoon birthday-girl stand-in */}
    <mesh position={[0,1.48,0]} castShadow><sphereGeometry args={[.48,32,32]}/><meshStandardMaterial color="#e9b18e" roughness={.8}/></mesh>
    <mesh position={[0,1.76,-.08]} scale={[1.03,1.05,.8]} castShadow><sphereGeometry args={[.49,32,32]}/><meshStandardMaterial color="#21151b" roughness={.95}/></mesh>
    <mesh position={[0,1.45,.34]} scale={[.8,.48,.35]}><sphereGeometry args={[.5,24,18]}/><meshStandardMaterial color="#e9b18e"/></mesh>
    <mesh position={[-.18,1.5,.62]}><sphereGeometry args={[.045,16,16]}/><meshBasicMaterial color="#33212b"/></mesh>
    <mesh position={[.18,1.5,.62]}><sphereGeometry args={[.045,16,16]}/><meshBasicMaterial color="#33212b"/></mesh>
    <mesh position={[0,1.38,.64]} rotation={[0,0,Math.PI]}><torusGeometry args={[.09,.012,8,18,Math.PI]}/><meshStandardMaterial color="#a84d68"/></mesh>
    <mesh position={[0,1.88,.02]} rotation={[0,0,0]}><torusGeometry args={[.33,.045,8,32,Math.PI]}/><meshStandardMaterial color="#f7d36f" metalness={.55}/></mesh>
    <mesh position={[0,2.25,0]} rotation={[0,0,0]}><coneGeometry args={[.16,.25,5]}/><meshStandardMaterial color="#f5d16c" metalness={.45}/></mesh>
    <mesh position={[0,.72,0]} castShadow><coneGeometry args={[.55,.95,32,1,false,0,Math.PI*2]}/><meshStandardMaterial color="#e9a9cb" roughness={.72}/></mesh>
    <mesh position={[0,1.06,.03]}><torusGeometry args={[.29,.035,8,32]}/><meshStandardMaterial color="#fff0f6"/></mesh>
    <mesh position={[0,.96,.49]}><boxGeometry args={[.56,.13,.025]}/><meshStandardMaterial color="#fff8f5"/></mesh>
    <mesh position={[0,.96,.51]}><planeGeometry args={[.52,.11]}/><meshBasicMaterial color="#9b5879"/></mesh>
    <mesh position={[-.64,.75,0]} rotation={[0,0,-.35]}><capsuleGeometry args={[.11,.48,6,12]}/><meshStandardMaterial color="#e9b18e"/></mesh>
    <mesh position={[.64,.75,0]} rotation={[0,0,.35]}><capsuleGeometry args={[.11,.48,6,12]}/><meshStandardMaterial color="#e9b18e"/></mesh>
    <mesh position={[-.22,.12,0]}><capsuleGeometry args={[.13,.42,6,12]}/><meshStandardMaterial color="#f2d3e4"/></mesh>
    <mesh position={[.22,.12,0]}><capsuleGeometry args={[.13,.42,6,12]}/><meshStandardMaterial color="#f2d3e4"/></mesh>
    <mesh position={[-.22,-.14,.04]}><boxGeometry args={[.3,.12,.42]}/><meshStandardMaterial color="#f7d36f"/></mesh>
    <mesh position={[.22,-.14,.04]}><boxGeometry args={[.3,.12,.42]}/><meshStandardMaterial color="#f7d36f"/></mesh>
  </group>;
}
function CakeModel({ onClick, blown }) {
  return <group position={[2.05,-.5,.5]} onClick={(e)=>{e.stopPropagation();onClick();}}>
    <mesh position={[0,.45,0]} castShadow><cylinderGeometry args={[.53,.58,.55,48]}/><meshStandardMaterial color="#fff0f3" roughness={.5}/></mesh>
    <mesh position={[0,.76,0]}><cylinderGeometry args={[.56,.56,.12,48]}/><meshStandardMaterial color="#e9a4c6"/></mesh>
    {[...Array(5)].map((_,i)=><group key={i} position={[(i-2)*.19,.9,0]}>
      <mesh><cylinderGeometry args={[.025,.025,.22,12]}/><meshStandardMaterial color="#fff4cf"/></mesh>
      {!blown && <mesh position={[0,.14,0]}><sphereGeometry args={[.055,12,12]}/><meshBasicMaterial color="#ffb45c"/></mesh>}
    </group>)}
  </group>;
}
function Room({ openPanel, blown, setBlown }) {
  const floorMat = useMemo(()=>new THREE.MeshStandardMaterial({color:'#f4dce9',roughness:.8}),[]);
  return <>
    <color attach="background" args={['#f7e8f1']} />
    <ambientLight intensity={1.25}/><directionalLight position={[-4,7,5]} intensity={2.1} castShadow shadow-mapSize={[1024,1024]}/><pointLight position={[0,3,2]} color="#ffc5e1" intensity={1.3}/>
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.35,0]} receiveShadow><planeGeometry args={[12,10]}/><primitive object={floorMat}/></mesh>
    <mesh position={[0,1.5,-3.1]}><boxGeometry args={[10,6,.25]}/><meshStandardMaterial color="#f9eaf2" roughness={.9}/></mesh>
    <mesh position={[-4.8,1.2,-2.8]}><boxGeometry args={[.12,4.8,.4]}/><meshStandardMaterial color="#d9b3cb"/></mesh>
    <mesh position={[4.8,1.2,-2.8]}><boxGeometry args={[.12,4.8,.4]}/><meshStandardMaterial color="#d9b3cb"/></mesh>
    <mesh position={[0,3.75,-2.95]}><boxGeometry args={[5.5,.08,.12]}/><meshStandardMaterial color="#d6a8c4"/></mesh>
    <Sparkles count={90} scale={[9,5,7]} size={2.1} speed={.25} color="#fff5c8"/>
    <Balloon position={[-3.7,1.5,-.8]} color="#e7a7cf"/><Balloon position={[-3.2,2.1,-1.1]} color="#f7d36f"/><Balloon position={[3.6,1.8,-.7]} color="#c4b2ec"/><Balloon position={[3.15,2.4,-1.2]} color="#f2a8b8"/><Balloon position={[-2.8,2.9,-2]} color="#fff0f5"/><Balloon position={[2.7,3,-2]} color="#e7a7cf"/>
    <Float speed={1.2} rotationIntensity={.04} floatIntensity={.15}><Html position={[0,3.1,-2.65]} center transform distanceFactor={5}><div className="room-sign">HAPPY BIRTHDAY <span>AKSHITA</span></div></Html></Float>
    <Character/>
    <GiftBox position={[-2.2,-.98,.45]} color="#c5b4ee" ribbon="#fff0cf" onClick={()=>openPanel('gift')}/>
    <GiftBox position={[-1.65,-1.04,1.05]} color="#f3b1cc" ribbon="#fff7ef" scale={.78} onClick={()=>openPanel('memories')}/>
    <GiftBox position={[2.8,-1.02,-.2]} color="#f4d27c" ribbon="#fff4f7" scale={.9} onClick={()=>openPanel('wish')}/>
    <CakeModel onClick={()=>openPanel('cake')} blown={blown}/>
    <group position={[-3.25,.15,-1.8]} onClick={()=>openPanel('memories')}>
      <mesh><boxGeometry args={[1.1,1.35,.12]}/><meshStandardMaterial color="#d4b4cb"/></mesh>
      <mesh position={[0,0,.075]}><planeGeometry args={[.92,1.17]}/><meshBasicMaterial map={new THREE.TextureLoader().load('/akshita-reference.png')} /></mesh>
      <mesh position={[0,-.82,.08]}><boxGeometry args={[1.2,.13,.15]}/><meshStandardMaterial color="#f4d27c"/></mesh>
    </group>
    <OrbitControls enablePan={false} minDistance={7} maxDistance={11} minPolarAngle={Math.PI/3.1} maxPolarAngle={Math.PI/2.05} target={[0,.35,0]} />
  </>;
}
function App(){
  const [panel,setPanel]=useState(''); const [blown,setBlown]=useState(false); const [muted,setMuted]=useState(true); const [celebrated,setCelebrated]=useState(false);
  const [memories,setMemories]=useState(['A little collection of our favourite moments.','Add your favourite photos and captions here.']);
  const [wish,setWish]=useState('Happy Birthday, Akshita! 💗\n\nWishing you a year filled with laughter, beautiful surprises and everything that makes you happy. Keep shining and keep being wonderfully you.\n\nWith lots of love!');
  const confetti=()=>{setCelebrated(true);setTimeout(()=>setCelebrated(false),5000)};
  const content={
    wish:{icon:<Heart/>,title:'A little note for you',body:<><p className="letter">{wish}</p><div className="tiny-note">Made with love, just for you ♡</div></>},
    memories:{icon:<Camera/>,title:'Our little memories',body:<><img className="memory-photo" src="/akshita-reference.png"/><p className="caption">A favourite picture of the birthday girl ✨</p><div className="memory-list">{memories.map((m,i)=><div key={i} className="memory-item">✦ {m}</div>)}</div><p className="edit-hint">We can add your photos and real memories in the next round.</p></>},
    gift:{icon:<Gift/>,title:'A surprise for you!',body:<><div className="big-gift">🎁</div><p>One little box of happiness, wrapped especially for you.</p><p className="caption">More surprises coming soon…</p></>},
    cake:{icon:<Cake/>,title:'Make a birthday wish!',body:<><div className="cake-emoji">🎂</div><p>{blown?'You did it! Make a wish, Akshita!':'Take a deep breath and blow out your candles.'}</p><button className="primary" onClick={()=>{setBlown(true);confetti();}}> {blown?'Celebrate again':'Blow out the candles'} ✨</button><p className="edit-hint">Microphone blowing can be added after the first preview.</p></>}
  };
  return <main className="app-shell">
    <div className="topbar"><div className="brand"><span className="brand-star">✦</span> a little world for Akshita</div><button className="sound" onClick={()=>setMuted(!muted)} aria-label="Toggle sound">{muted?<VolumeX size={17}/>:<Volume2 size={17}/>}<span>{muted?'Sound off':'Sound on'}</span></button></div>
    <section className="hero-copy"><div className="eyebrow"><Stars size={14}/> YOUR DAY, YOUR LITTLE WORLD <Stars size={14}/></div><h1>Happy Birthday,<br/><em>Akshita!</em></h1><p>There are little surprises waiting for you around the room.</p><div className="hint-pill">↗ Tap the gifts, photo frame & cake to explore</div></section>
    <div className="scene-wrap"><Canvas shadows camera={{position:[0,2.1,9.4],fov:42}} dpr={[1,1.8]}><Suspense fallback={null}><Room openPanel={setPanel} blown={blown} setBlown={setBlown}/><Environment preset="studio"/></Suspense></Canvas>
      <div className="scene-label left-label">✦ THE GIFT CORNER</div><div className="scene-label right-label">✦ MAKE A WISH</div>
      {celebrated&&<div className="celebration">🎉 HAPPY BIRTHDAY AKSHITA! 🎉<span>May your day sparkle!</span></div>}
    </div>
    <div className="bottom-hint"><span>♡</span> A birthday room made with love <span>♡</span></div>
    {panel&&<div className="modal-backdrop" onClick={()=>setPanel('')}><section className="modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setPanel('')}><X size={19}/></button><div className="modal-icon">{content[panel].icon}</div><h2>{content[panel].title}</h2>{content[panel].body}<button className="text-button" onClick={()=>setPanel('')}>Back to the room <ArrowRight size={15}/></button></section></div>}
    <footer>Made with ♡ for Akshita · First little preview</footer>
  </main>
}

createRoot(document.getElementById('root')).render(<App/>);
