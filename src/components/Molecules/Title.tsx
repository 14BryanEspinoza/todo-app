import {
  TbLayoutSidebarLeftCollapse,
  TbLayoutSidebarLeftExpand,
} from 'react-icons/tb';
import { Button } from '@components/Atoms';

interface Props {
  isCollapsed: boolean;
  onToggle: () => void;
}

export const Title = ({ isCollapsed, onToggle }: Props) => {
  return (
    <div
      className={`flex w-full items-center ${isCollapsed ? 'justify-center' : 'justify-between border-b-2 border-border pb-3 md:pb-4'}`}
    >
      {!isCollapsed && (
        <h1 className="m-2 text-xl font-bold tracking-widest text-text">
          ToDo App
        </h1>
      )}

      <Button
        onClick={onToggle}
        aria-expanded={!isCollapsed}
        aria-controls="app-aside"
        aria-label={
          isCollapsed ? 'Expandir panel lateral' : 'Contraer panel lateral'
        }
        title={isCollapsed ? 'Expandir' : 'Contraer'}
        className="flex rounded-xl border border-border bg-bg/50 p-2"
      >
        {isCollapsed ? (
          <TbLayoutSidebarLeftExpand className="size-6" />
        ) : (
          <TbLayoutSidebarLeftCollapse className="size-6" />
        )}
      </Button>
    </div>
  );
};
