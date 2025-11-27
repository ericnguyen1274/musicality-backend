const success = (res, data, message = 'OK') => {
  return res.json({ status: 'success', message, data });
};

const error = (res, message = 'Error', status = 500) => {
  return res.status(status).json({ status: 'error', message });
};

module.exports = { success, error };
