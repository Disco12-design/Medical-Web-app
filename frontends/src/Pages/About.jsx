import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="About">
      <div className="About-us">
        <p>About<span>US</span></p>
      </div>
      <div className="About-content">
        <div className="About-doctor">
          <img src="Images/About-us.jpg" alt="" />
        </div>
        <div className="About-details">
          <p>Doctors are the cornerstone of healthcare, dedicating their lives to healing and saving others. Their knowledge, skills, and commitment to medicine transform lives, whether by performing complex surgeries, diagnosing challenging conditions, or providing compassionate care during critical moments. They bring a combination of scientific expertise and human empathy that few other professions can offer, making them indispensable in society.</p>
          <p>What sets doctors apart is their unwavering dedication to continuous learning and adaptation. Medicine evolves rapidly, and doctors remain at the forefront of innovation, mastering new technologies and treatments to improve patient outcomes. Their ability to balance the science of medicine with the art of communication ensures that patients not only receive the best care but also feel heard, understood, and comforted.</p>
          <p>Beyond the hospital or clinic, doctors inspire communities by embodying resilience and hope. In times of crisis, such as global pandemics or natural disasters, they work tirelessly, often at great personal sacrifice, to protect public health. Their selflessness and courage remind us of the profound impact that one person can have in the lives of many.</p>
        </div>
      </div>
      <div className="About-vision">
        <p>Why<span>US</span></p>
        <div className="About-column">
          <div className="About-column-table">
            <h1>Efficiency:</h1>
            <p>Doctors seamlessly combine their extensive knowledge with cutting-edge advancements and empathetic communication to deliver timely, effective care that transforms lives.</p>
          </div>
          <div className="About-column-table">
            <h1>Convenience:</h1>
            <p>Doctors provide accessible care through various settings, from clinics to hospitals, ensuring patients receive timely treatment and support whenever and wherever needed.</p>
          </div>
          <div className="About-column-table">
            <h1>Personalization:</h1>
            <p> Doctors tailor treatments and care plans to each patient’s unique needs, combining medical expertise with empathy to ensure the best possible outcomes.</p>
          </div>
        </div>
      
      </div>
    </div>
    
  );
};

export default About;