import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { LatLngExpression } from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface WeatherDataPoint {
  lat: number;
  lon: number;
  city: string;
  temperature: number;
  condition: string;
}

interface MapViewProps {
  weatherData: WeatherDataPoint[];
}

const MapView: React.FC<MapViewProps> = ({ weatherData }) => {
    const center: LatLngExpression = [51.505, -0.09];
    return (
        <MapContainer center={center} zoom={13} style={{ height: '100%', width: '100%' }}>
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            {weatherData.map((data: WeatherDataPoint, index: number) => (
                <Marker key={index} position={[data.lat, data.lon]}>
                    <Popup>
                        <div>
                            <h3>{data.city}</h3>
                            <p>Temperature: {data.temperature}°C</p>
                            <p>Condition: {data.condition}</p>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
};

export default MapView;