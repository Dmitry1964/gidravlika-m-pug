import L from "leaflet";
import "leaflet/dist/leaflet.css";

const mapElement = document.querySelector("#map");

const ICON_SIZIES = [52, 52];
const ICON_ANCHOR_SIZIES = [26, 52];

if (mapElement) {
  const map = L.map(mapElement).setView([48.822733, 44.609915], 15);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);

  L.circleMarker([48.822733, 44.609915], {
    radius: 8,
    color: "#b21f24",
    fillColor: "#e32f35",
    fillOpacity: 1,
    weight: 3,
  })
    .addTo(map)
    .bindPopup("<strong>Гидравлика-М</strong>")
    .openPopup();
}
