import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchFeed } from '../../shared/services/hackernews-api';
import { Story } from '../../shared/models/story';
import Item from './Item';
import Loader from '../shared/Loader';
import ErrorMessage from '../shared/ErrorMessage';
import Navigation from './Navigation';
import './Feed.scss';

interface FeedProps {
    feedType: string;
}

function Feed({ feedType }: FeedProps) {
    const { page } = useParams<{ page: string }>();
    const [items, setItems] = useState<Story[] | null>(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(true);

    const pageNum = page ? parseInt(page, 10) : 1;
    const listStart = ((pageNum - 1) * 30) + 1;

    useEffect(() => {
        const loadFeed = async () => {
            setLoading(true);
            setErrorMessage('');
            setItems(null);

            try {
                const feedItems = await fetchFeed(feedType, pageNum);
                setItems(feedItems);
                window.scrollTo(0, 0);
            } catch (error) {
                setErrorMessage(`Could not load ${feedType} stories.`);
            } finally {
                setLoading(false);
            }
        };

        loadFeed();
    }, [feedType, pageNum]);

    if (loading && !items) {
        return <Loader />;
    }

    if (errorMessage && !items) {
        return <ErrorMessage message={errorMessage} />;
    }

    return (
        <div className="main-content">
            {items && (
                <div>
                    {feedType === 'jobs' && (
                        <p className="job-header">
                            These are jobs at startups that were funded by Y Combinator.
                            You can also get a job at a YC startup through{' '}
                            <a href="https://triplebyte.com/?ref=yc_jobs">Triplebyte</a>.
                        </p>
                    )}
                    {feedType !== 'new' && (
                        <ol 
                            className={feedType !== 'jobs' ? 'list-margin' : ''} 
                            start={listStart}
                        >
                            {items.map((item) => (
                                <li key={item.id} className="post">
                                    <Item item={item} />
                                </li>
                            ))}
                        </ol>
                    )}
                    <Navigation 
                        feedType={feedType} 
                        pageNum={pageNum} 
                        listStart={listStart} 
                        hasMore={items.length === 30} 
                    />
                </div>
            )}
        </div>
    );
}

export default Feed;
