import React from 'react';
import { Comment as CommentType } from '../../shared/models/comment';
import './Comment.scss';

interface CommentProps {
    comment: CommentType;
}

function Comment({ comment }: CommentProps) {
    if (comment.deleted || comment.dead) {
        return (
            <div className="comment deleted">
                <div className="comment-meta">
                    <span className="deleted-text">[deleted]</span>
                </div>
            </div>
        );
    }

    return (
        <div className="comment" style={{ marginLeft: `${comment.level * 20}px` }}>
            <div className="comment-meta">
                <span className="user">{comment.user}</span>
                <span className="separator">|</span>
                <span className="time">{comment.time_ago}</span>
            </div>
            <div 
                className="comment-content" 
                dangerouslySetInnerHTML={{ __html: comment.content }}
            />
            {comment.comments && comment.comments.length > 0 && (
                <div className="comment-replies">
                    {comment.comments.map((reply) => (
                        <Comment key={reply.id} comment={reply} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Comment;
