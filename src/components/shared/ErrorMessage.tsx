import React from 'react';
import './ErrorMessage.scss';

interface ErrorMessageProps {
    message: string;
}

function ErrorMessage({ message }: ErrorMessageProps) {
    return (
        <div className="error-message">
            <div className="error-content">
                <h3>Error</h3>
                <p>{message}</p>
            </div>
        </div>
    );
}

export default ErrorMessage;
