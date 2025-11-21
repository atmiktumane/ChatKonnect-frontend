import { notifications } from "@mantine/notifications";

const successNotification = (title: string, message: string) => {
  notifications.show({
    title: title,
    message: message,
    color: "#065f46",
    withBorder: true,
    withCloseButton: true,
    className: "!border-emerald-900",
  });
};

const errorNotification = (title: string, message: string) => {
  notifications.show({
    title: title,
    message: message,
    color: "red.9",
    withBorder: true,
    withCloseButton: true,
    className: "!border-red-500",
  });
};

export { successNotification, errorNotification };
