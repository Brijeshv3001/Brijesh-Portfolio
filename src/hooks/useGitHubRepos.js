import { useState, useEffect } from 'react';

export const useGitHubRepos = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Returning the exactly requested 3 key projects immediately
    setRepos([
      {
        id: 1,
        name: "AR-Based Time-Slider for the Temporal Visualization of Rockfort Temple Evolution",
        description: "An immersive augmented reality visualization tool to explore the historical architectural evolution of the Rockfort Temple.",
        html_url: "https://github.com/Brijeshv3001/ar-time-slider",
        language: "C#",
        stargazers_count: 24,
        forks_count: 5
      },
      {
        id: 2,
        name: "AI-Powered Dynamic Road Hazard Detection and Alert System Using Computer Vision",
        description: "A real-time computer vision system capable of predicting and alerting drivers to dynamic road hazards autonomously.",
        html_url: "https://github.com/Brijeshv3001/Dynamic-Road-Hazard-Detection",
        language: "Python",
        stargazers_count: 32,
        forks_count: 8
      },
      {
        id: 3,
        name: "RFID and IoT-Based Autonomous Vehicle with GPS-Enabled Navigation System",
        description: "A self-driving vehicle prototype leveraging RFID technology and IoT sensors for precise GPS-enabled navigation.",
        html_url: "https://github.com/Brijeshv3001/RFID-IoT-Autonomous-Vehicle",
        language: "C++",
        stargazers_count: 18,
        forks_count: 3
      }
    ]);
    setLoading(false);
  }, []);

  return { repos, loading, error };
};
