import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Assessment() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  // State to store answers
  const [answers, setAnswers] = useState({
    feeling: '',
    sleep: '',
    goal: ''
  });

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      // Submit form and navigate to a results/dashboard page
      console.log('Assessment complete:', answers);
      // For now, route back to home or a success page. Let's route to home.
      navigate('/');
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else navigate('/phase');
  };

  const updateAnswer = (field, value) => {
    setAnswers({ ...answers, [field]: value });
  };

  return (
    <main className="flex-1 flex flex-col justify-center items-center py-12 px-4 w-full max-w-4xl mx-auto">
      
      {/* Progress Bar */}
      <div className="w-full max-w-2xl mb-12">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-text-light uppercase tracking-wider">Step {step} of 3</span>
          <span className="text-sm font-medium text-text-light">{Math.round((step / 3) * 100)}% Completed</span>
        </div>
        <div className="h-2 w-full bg-secondary/50 rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500 ease-in-out"
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Card Container */}
      <div className="w-full max-w-2xl bg-white/70 backdrop-blur-md p-8 md:p-12 rounded-[2.5rem] shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-secondary/50 relative overflow-hidden">
        
        {/* Step 1: Emotional State */}
        {step === 1 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-text-dark mb-4 tracking-tight leading-tight">
              How have you been feeling over the past two weeks?
            </h2>
            <p className="text-text-light mb-8">
              Take a moment to reflect on your general mood and emotional baseline recently.
            </p>
            
            <div className="flex flex-col gap-3">
              {[
                "Mostly positive and balanced",
                "Experiencing occasional stress or anxiety",
                "Frequently overwhelmed or down",
                "Numb or disconnected from my emotions"
              ].map((option, i) => (
                <button
                  key={i}
                  onClick={() => updateAnswer('feeling', option)}
                  className={`text-left px-6 py-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    answers.feeling === option 
                      ? 'bg-primary/10 border-primary text-text-dark shadow-sm' 
                      : 'bg-white border-secondary/60 text-text-light hover:border-primary/40 hover:bg-white'
                  }`}
                >
                  <span className="font-medium">{option}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Physical/Lifestyle Impact */}
        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-text-dark mb-4 tracking-tight leading-tight">
              How would you describe your sleep and energy levels?
            </h2>
            <p className="text-text-light mb-8">
              Our mental health deeply connects with our physical well-being.
            </p>
            
            <div className="flex flex-col gap-3">
              {[
                "I sleep well and wake up rested",
                "My sleep is restless, but I manage",
                "I struggle to fall or stay asleep",
                "I feel constantly exhausted regardless of sleep"
              ].map((option, i) => (
                <button
                  key={i}
                  onClick={() => updateAnswer('sleep', option)}
                  className={`text-left px-6 py-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    answers.sleep === option 
                      ? 'bg-primary/10 border-primary text-text-dark shadow-sm' 
                      : 'bg-white border-secondary/60 text-text-light hover:border-primary/40 hover:bg-white'
                  }`}
                >
                  <span className="font-medium">{option}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Goals */}
        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-right-4 duration-500">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-text-dark mb-4 tracking-tight leading-tight">
              What are you hoping to achieve with MindFul?
            </h2>
            <p className="text-text-light mb-8">
              Understanding your goal helps us tailor the most effective guidance for your journey.
            </p>
            
            <div className="flex flex-col gap-3">
              {[
                "Develop better coping strategies for stress",
                "Improve my relationships and communication",
                "Heal from past trauma or continuous burnout",
                "Just looking for a safe space to vent and reflect"
              ].map((option, i) => (
                <button
                  key={i}
                  onClick={() => updateAnswer('goal', option)}
                  className={`text-left px-6 py-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    answers.goal === option 
                      ? 'bg-primary/10 border-primary text-text-dark shadow-sm' 
                      : 'bg-white border-secondary/60 text-text-light hover:border-primary/40 hover:bg-white'
                  }`}
                >
                  <span className="font-medium">{option}</span>
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between items-center w-full max-w-2xl mt-8">
        <button 
          onClick={handleBack}
          className="px-8 py-3 rounded-full font-medium text-text-light hover:text-text-dark transition-colors cursor-pointer"
        >
          Back
        </button>
        
        <button 
          onClick={handleNext}
          disabled={
            (step === 1 && !answers.feeling) || 
            (step === 2 && !answers.sleep) || 
            (step === 3 && !answers.goal)
          }
          className={`px-10 py-3.5 rounded-full font-medium tracking-wide transition-all ${
            ((step === 1 && answers.feeling) || (step === 2 && answers.sleep) || (step === 3 && answers.goal))
              ? 'bg-primary text-white cursor-pointer hover:bg-primary-hover shadow-[0_4px_14px_rgba(140,179,140,0.3)] hover:-translate-y-0.5' 
              : 'bg-secondary text-text-light/50 cursor-not-allowed'
          }`}
        >
          {step === 3 ? 'FINISH' : 'NEXT'}
        </button>
      </div>

    </main>
  );
}
