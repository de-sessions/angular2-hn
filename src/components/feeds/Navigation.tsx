import React from 'react';
import { Link } from 'react-router-dom';

interface NavigationProps {
    feedType: string;
    pageNum: number;
    listStart: number;
    hasMore: boolean;
}

function Navigation({ feedType, pageNum, listStart, hasMore }: NavigationProps) {
    return (
        <div className="nav">
            {listStart !== 1 && (
                <Link 
                    to={`/${feedType}/${pageNum - 1}`} 
                    className="prev"
                >
                    ‹ Prev
                </Link>
            )}
            {hasMore && (
                <Link 
                    to={`/${feedType}/${pageNum + 1}`} 
                    className="more"
                >
                    More ›
                </Link>
            )}
        </div>
    );
}

export default Navigation;
