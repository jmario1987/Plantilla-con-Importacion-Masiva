// LeadCard.tsx

import React, { useState, useMemo } from 'react';
import { Lead, Stage } from '../../types';
import LeadDetailsModal from '../leads/LeadDetailsModal';
import styles from './LeadCard.module.css';

interface LeadCardProps {
  lead: Lead;
  stage: Stage;
  handleDragEnd: (e: React.DragEvent<HTMLDivElement>) => void;
}

// --- FUNCIONES AUXILIARES ---
function getBadgeClass(days: number) {
  if (days <= 3) return `${styles.badge} ${styles.badgeOk}`;
  if (days <= 7) return `${styles.badge} ${styles.badgeWarn}`;
  return `${styles.badge} ${styles.badgeDanger}`;
}

function formatDate(dateStr?: string) {
  if (!dateStr) return 'N/A';
  const d = new Date(dateStr);
  return d.toLocaleDateString();
}

const LeadCard: React.FC<LeadCardProps> = ({ lead, stage, handleDragEnd }) => {
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  const daysInCurrentStage = useMemo(() => {
    if (!lead.statusHistory || lead.statusHistory.length === 0) {
      const timeDiff = new Date().getTime() - new Date(lead.createdAt).getTime();
      return Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    }
    const lastStageEntry = lead.statusHistory[lead.statusHistory.length - 1];
    const timeDiff = new Date().getTime() - new Date(lastStageEntry.date).getTime();
    return Math.floor(timeDiff / (1000 * 60 * 60 * 24));
  }, [lead.statusHistory, lead.createdAt]);

  const daysSinceLastUpdate = useMemo(() => {
    const referenceDate = lead.lastUpdate || lead.createdAt;
    const timeDiff = new Date().getTime() - new Date(referenceDate).getTime();
    return Math.floor(timeDiff / (1000 * 60 * 60 * 24));
  }, [lead.lastUpdate, lead.createdAt]);

  const stageEntry = useMemo(() => {
    if (!lead.statusHistory || lead.statusHistory.length === 0) return undefined;
    return lead.statusHistory.find(h => h.status === stage.name);
  }, [lead.statusHistory, stage.name]);

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('leadId', lead.id);
    e.dataTransfer.setData('originalStatus', lead.status);
    e.currentTarget.classList.add('opacity-50');
  };

  const openDetailsModal = () => setIsDetailsModalOpen(true);

  return (
    <>
      <div
        draggable
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        className="bg-white dark:bg-gray-800 rounded-lg p-3 shadow-md border-l-4 flex flex-col justify-between"
        style={{ borderLeftColor: stage?.color || '#cccccc', minHeight: 120 }}
      >
        <div onClick={openDetailsModal} className="cursor-pointer flex-1">
          <div className="flex justify-between items-start">
            <h4 className="font-bold text-gray-900 dark:text-white flex-1 pr-2">{lead.name}</h4>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-300 mt-1">{lead.company}</p>
        </div>

        {/* --- Indicadores compactos y alineados --- */}
        <div className="flex justify-between items-center mt-4 pt-2 border-t border-gray-200 dark:border-gray-700">
          <div className="flex gap-2">
            <span className={getBadgeClass(daysSinceLastUpdate)}>
              <span className={styles.tooltip}>
                ✍️ {daysSinceLastUpdate === 0 ? 'Hoy' : `${daysSinceLastUpdate}d`}
                <span className={styles.tooltipText}>
                  Última actualización: {formatDate(lead.lastUpdate)}
                </span>
              </span>
            </span>
            <span className={getBadgeClass(daysInCurrentStage)}>
              <span className={styles.tooltip}>
                🗓️ {daysInCurrentStage}d en etapa
                <span className={styles.tooltipText}>
                  Entró en etapa: {stageEntry ? formatDate(stageEntry.date) : 'N/A'}
                </span>
              </span>
            </span>
          </div>
        </div>
      </div>

      {isDetailsModalOpen && (
        <LeadDetailsModal
          lead={lead}
          isOpen={isDetailsModalOpen}
          onClose={() => setIsDetailsModalOpen(false)}
        />
      )}
    </>
  );
};

export default LeadCard;