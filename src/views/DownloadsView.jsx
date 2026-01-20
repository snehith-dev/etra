import { Download, CheckCircle, Clock, Trash2 } from 'lucide-react';
import './Views.css';

function DownloadsView() {
    const downloads = [
        { id: 1, title: 'Download Item 1', progress: 100, size: '1.2 GB', status: 'completed' },
        { id: 2, title: 'Download Item 2', progress: 65, size: '850 MB', status: 'downloading' },
        { id: 3, title: 'Download Item 3', progress: 30, size: '2.1 GB', status: 'downloading' },
        { id: 4, title: 'Download Item 4', progress: 100, size: '750 MB', status: 'completed' },
    ];

    return (
        <div className="view-content">
            <div className="view-header">
                <h1 className="view-title gradient-text">
                    <Download size={32} style={{ display: 'inline', marginRight: '12px' }} />
                    Downloads
                </h1>
                <p className="view-subtitle">Manage your downloads</p>
            </div>

            <div className="downloads-list">
                {downloads.map((item, index) => (
                    <div
                        key={item.id}
                        className="download-item glass"
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className="download-icon">
                            {item.status === 'completed' ? (
                                <CheckCircle size={24} color="var(--accent-green)" />
                            ) : (
                                <Clock size={24} color="var(--accent-blue)" />
                            )}
                        </div>

                        <div className="download-info">
                            <h3 className="download-title">{item.title}</h3>
                            <p className="download-meta">{item.size}</p>

                            {item.status === 'downloading' && (
                                <div className="progress-bar">
                                    <div
                                        className="progress-fill"
                                        style={{ width: `${item.progress}%` }}
                                    ></div>
                                </div>
                            )}

                            <p className="download-status">
                                {item.status === 'completed' ? 'Completed' : `${item.progress}% complete`}
                            </p>
                        </div>

                        <button className="download-action">
                            <Trash2 size={20} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default DownloadsView;
