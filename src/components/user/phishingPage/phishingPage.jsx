import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from '../../api/axios';
import './phishingPage.css';

const PhishingPage = () => {
  const [searchParams] = useSearchParams();
  const campaignId = searchParams.get('campaignId');
  const email = searchParams.get('email');
  const [showTraining, setShowTraining] = useState(false);

  useEffect(() => {
    if (campaignId && email) {
      console.log("📦 Tracking with:", { campaignId, email });

      axios
        .post(
          `/api/campaigns/${campaignId}/track?email=${encodeURIComponent(email)}`
        )
        .then(() => console.log('✅ Click tracked'))
        .catch((err) => console.error('❌ Error tracking click', err));
    } else {
      console.warn('⚠️ Missing campaignId or email in URL');
    }
  }, [campaignId, email]);

  return (
    <div className="phishing-container">
      <div className="phishing-box">
        {!showTraining ? (
          <>
            <h2>⚠️ You Just Failed a Phishing Simulation</h2>
            <p>
              This was a <strong>phishing awareness test</strong>. Clicking on suspicious
              links can put you and your organization at risk.
            </p>
            <p>
              Don’t worry, this is a learning opportunity. Click below to start a short
              training session on how to recognize and avoid phishing attacks.
            </p>
            <button onClick={() => setShowTraining(true)} className="training-btn">
              🎓 Begin Training
            </button>
          </>
        ) : (
          <div className="training-section">
            <h3>📺 Phishing Awareness Training</h3>
            <p>Watch this short video to learn how to identify and protect yourself from phishing attempts.</p>

            {/* Embed YouTube/Vimeo or internal video */}
            <div className="video-wrapper">
              <iframe
                width="100%"
                height="315"
                src="https://www.youtube.com/embed/XBkzBrXlle0"
                title="Phishing Awareness Training"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <p>
              After watching, remember to stay alert: <br />
              ✅ Check sender addresses <br />
              ✅ Hover over links before clicking <br />
              ✅ Be cautious of urgent or unusual requests
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PhishingPage;
