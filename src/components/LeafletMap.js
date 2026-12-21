import { WebView } from 'react-native-webview';
import admin from '../assets/geo/admin.json';
import risk from '../assets/geo/risk.json';
import { JENIS, RISIKO } from '../assets/constants';

export default function LeafletMap({ reports, jenis, kecamatan, showRisk }) {
  const match = (p) => (jenis === 'Semua' || p.jenis === jenis) && (kecamatan === 'Semua' || p.kecamatan === kecamatan);
  const data = JSON.stringify({
    admin: admin.features.filter((f) => kecamatan === 'Semua' || f.properties.kecamatan === kecamatan),
    risk: showRisk ? risk.features.filter((f) => match(f.properties)) : [],
    reports: reports.filter(match).map(({ foto, ...r }) => r),
    JENIS, RISIKO,
  }).replace(/</g, '\\u003c');

  const html = `<!DOCTYPE html><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>
<style>html,body,#m{height:100%;margin:0}.lg{background:#fff;padding:6px;border-radius:6px;font:11px sans-serif}i{display:inline-block;width:10px;height:10px;margin-right:4px}</style>
<div id="m"></div><script>
const D=${data};
const esc=t=>String(t).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
const map=L.map('m').setView([-7.5,108.95],10);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(map);
const a=L.geoJSON(D.admin,{style:{color:'#0d47a1',weight:2,fill:false,dashArray:'5'},onEachFeature:(f,l)=>l.bindTooltip(esc(f.properties.kecamatan))}).addTo(map);
L.geoJSON(D.risk,{style:f=>({color:D.RISIKO[f.properties.risiko],fillOpacity:.4,weight:1}),
onEachFeature:(f,l)=>{const p=f.properties;l.bindPopup('<b>Zona rawan (contoh)</b><br>'+esc(p.kecamatan)+'<br>'+esc(p.jenis)+'<br>Risiko: '+esc(p.risiko))}}).addTo(map);
D.reports.forEach(r=>L.circleMarker([r.lat,r.lng],{radius:8,color:'#fff',weight:2,fillColor:D.JENIS[r.jenis],fillOpacity:1}).addTo(map)
.bindPopup('<b>'+esc(r.judul)+'</b><br>'+esc(r.desa)+', '+esc(r.kecamatan)+'<br>'+esc(r.jenis)+'<br>Dampak: '+esc(r.tingkat)+'<br>'+esc(r.tanggal)));
if(D.admin.length&&D.admin.length<3)map.fitBounds(a.getBounds());
const lg=L.control({position:'bottomright'});
lg.onAdd=()=>{const d=L.DomUtil.create('div','lg');const row=(o,round)=>Object.entries(o).map(([k,c])=>'<i style="background:'+c+(round?';border-radius:5px':'')+'"></i>'+k).join('<br>');
d.innerHTML='<b>Kejadian (titik)</b><br>'+row(D.JENIS,true)+'<br><b>Zona risiko (area)</b><br>'+row(D.RISIKO)+'<br>- - Batas wilayah';return d};
lg.addTo(map);
</script>`;
  return <WebView originWhitelist={['*']} source={{ html, baseUrl: 'https://siagaloka.app' }} style={{ flex: 1 }} />;
}
