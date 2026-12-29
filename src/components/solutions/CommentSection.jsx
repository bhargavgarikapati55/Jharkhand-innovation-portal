import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { usePortal } from '../../context/PortalContext';
import Button from '../common/Button';
import { MessageSquare, Send } from 'lucide-react';

export default function CommentSection({ solutionId, comments = [] }) {
  const { currentUser } = useAuth();
  const { addComment } = usePortal();
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setSubmitting(true);
    setTimeout(() => {
      addComment(solutionId, text.trim(), currentUser);
      setText('');
      setSubmitting(false);
    }, 400);
  };

  return (
    <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-6 sm:p-8 shadow-sm">
      <div className="flex items-center gap-2 mb-6">
        <MessageSquare className="w-5 h-5 text-secondary" />
        <h3 className="font-headline text-base font-bold text-on-surface">
          Evaluator & Stakeholder Discussion ({comments.length})
        </h3>
      </div>

      {/* Add Comment Input */}
      <form onSubmit={handleSubmit} className="mb-8">
        <div className="flex items-start gap-3">
          <img
            src={currentUser?.avatar}
            alt={currentUser?.name}
            className="w-9 h-9 rounded-full object-cover border border-primary/30 shrink-0"
          />
          <div className="flex-1">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Leave feedback, evaluator note, or collaboration inquiry..."
              rows={3}
              className="w-full text-xs font-medium p-3.5 rounded-xl bg-surface-container-low border border-outline-variant/40 text-on-surface focus:bg-white focus:outline-none focus:border-secondary transition-all"
            />
            <div className="flex justify-between items-center mt-2">
              <span className="text-[11px] text-on-surface-variant">
                Commenting as <span className="font-bold text-primary">{currentUser?.name}</span> ({currentUser?.roleLabel})
              </span>
              <Button
                type="submit"
                size="sm"
                variant="secondary"
                disabled={!text.trim()}
                loading={submitting}
                iconRight={Send}
              >
                Post Comment
              </Button>
            </div>
          </div>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-4 divide-y divide-outline-variant/20">
        {comments.length === 0 ? (
          <div className="text-center py-6 text-xs text-on-surface-variant">
            No comments or evaluator notes yet. Be the first to start the discussion!
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="pt-4 first:pt-0 flex items-start gap-3">
              <img
                src={comment.avatar}
                alt={comment.author}
                className="w-8 h-8 rounded-full object-cover border border-outline-variant/30 shrink-0 mt-0.5"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-headline text-xs font-bold text-on-surface">
                      {comment.author}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary-fixed/50 text-secondary font-semibold">
                      {comment.role}
                    </span>
                  </div>
                  <span className="text-[10px] text-on-surface-variant font-medium">
                    {comment.date}
                  </span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {comment.text}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
