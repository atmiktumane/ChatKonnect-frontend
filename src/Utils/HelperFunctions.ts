const getSenderDetailsFunction = (currentUser: any, users: any) => {
  return users[0]._id == currentUser.id ? users[1] : users[0];
};

export { getSenderDetailsFunction };
