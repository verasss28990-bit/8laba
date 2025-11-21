import React, { createContext, useState, useContext } from 'react';

const FeedbackContext = createContext();

export const useFeedback = () => {
  const context = useContext(FeedbackContext);
  if (!context) {
    throw new Error('useFeedback must be used within FeedbackProvider');
  }
  return context;
};

export const FeedbackProvider = ({ children }) => {
  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = localStorage.getItem('feedbacks');
    return saved ? JSON.parse(saved) : []; // ТОЛЬКО пустой массив, без автоматических отзывов
  });

  const addFeedback = (feedback) => {
    const newFeedback = {
      ...feedback,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      status: 'active'
    };
    
    const updatedFeedbacks = [...feedbacks, newFeedback];
    setFeedbacks(updatedFeedbacks);
    localStorage.setItem('feedbacks', JSON.stringify(updatedFeedbacks));
  };

  const updateFeedbackStatus = (feedbackId, status) => {
    const updatedFeedbacks = feedbacks.map(feedback =>
      feedback.id === feedbackId ? { ...feedback, status } : feedback
    );
    setFeedbacks(updatedFeedbacks);
    localStorage.setItem('feedbacks', JSON.stringify(updatedFeedbacks));
  };

  const deleteFeedback = (feedbackId) => {
    const updatedFeedbacks = feedbacks.filter(feedback => feedback.id !== feedbackId);
    setFeedbacks(updatedFeedbacks);
    localStorage.setItem('feedbacks', JSON.stringify(updatedFeedbacks));
  };

  const getActiveFeedbacks = () => {
    return feedbacks.filter(feedback => feedback.status === 'active');
  };

  return (
    <FeedbackContext.Provider value={{
      feedbacks,
      addFeedback,
      updateFeedbackStatus,
      deleteFeedback,
      getActiveFeedbacks
    }}>
      {children}
    </FeedbackContext.Provider>
  );
};