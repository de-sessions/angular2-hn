import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchUser } from '../../shared/services/hackernews-api';
import { User as UserType } from '../../shared/models/user';
import Loader from '../shared/Loader';
import ErrorMessage from '../shared/ErrorMessage';
import './User.scss';

function User() {
    const { id } = useParams<{ id: string }>();
    const [user, setUser] = useState<UserType | null>(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            if (!id) return;

            setLoading(true);
            setErrorMessage('');

            try {
                const userData = await fetchUser(id);
                setUser(userData);
                window.scrollTo(0, 0);
            } catch (error) {
                setErrorMessage('Could not load user information.');
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, [id]);

    if (loading) {
        return <Loader />;
    }

    if (errorMessage) {
        return <ErrorMessage message={errorMessage} />;
    }

    if (!user) {
        return <ErrorMessage message="User not found" />;
    }

    return (
        <div className="user-profile">
            <div className="user-header">
                <h1>{user.id}</h1>
                <div className="user-stats">
                    <div className="stat">
                        <span className="label">Karma:</span>
                        <span className="value">{user.karma}</span>
                    </div>
                    <div className="stat">
                        <span className="label">Created:</span>
                        <span className="value">{user.created_time}</span>
                    </div>
                    {user.avg && (
                        <div className="stat">
                            <span className="label">Average:</span>
                            <span className="value">{user.avg}</span>
                        </div>
                    )}
                </div>
            </div>
            
            {user.about && (
                <div className="user-about">
                    <h3>About</h3>
                    <div 
                        className="about-content" 
                        dangerouslySetInnerHTML={{ __html: user.about }}
                    />
                </div>
            )}
        </div>
    );
}

export default User;
