import { Modal } from "@mantine/core";

export const ProfileModal = ({ open, onClose, name, email }: any) => {
  return (
    <>
      <Modal opened={open} onClose={onClose} title="Profile" centered>
        {/* Modal content */}
        <div className="bg-emerald-900 flex flex-col items-center gap-2 text-white font-medium p-3 rounded-md">
          <p>
            Name : <span className="font-bold">{name}</span>
          </p>
          <p>
            Email : <span className="font-bold">{email}</span>
          </p>
        </div>
      </Modal>
    </>
  );
};
