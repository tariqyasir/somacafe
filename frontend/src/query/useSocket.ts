export const useSocketSubscribes = () => {
  const roomConnected = (data: string, updateData: (newData: any) => void) => {
    updateData(data);
  };

  const fetchChatHistory = (
    data: string,
    updateData?: (newData: any) => void
  ) => {
    if (updateData) {
      updateData(JSON.parse(data));
    }
  };

  const newMessageArrived = (
    data: string,
    updateData: (newData: any) => void
  ) => {
    updateData((prev: any) => {
      return [...prev, JSON.parse(data)];
    });
  };

  const messageEdited = (data: string, updateData: (newData: any) => void) => {
    const updatedMsg = JSON.parse(data);
    updateData((prev: any) => {
      const newData = prev.map((chat: any) => {
        if (chat.id === updatedMsg.id) {
          return { ...chat, msg: updatedMsg.message };
        }
        return chat;
      });
      return newData;
    });
  };

  const messageDeleted = (data: string, updateData: (newData: any) => void) => {
    const { id } = JSON.parse(data);
    updateData((prev: any) => {
      const newData = prev.filter((chat: any) => chat.id !== id);
      return newData;
    });
  };

  const messageLiked = (data: string, updateData: (newData: any) => void) => {
    const { id } = JSON.parse(data);
    updateData((prev: any) => {
      const newData = prev.map((chat: any) => {
        if (chat.id === id) {
          return { ...chat, countLikes: chat.countLikes + 1 };
        }
        return chat;
      });
      return newData;
    });
  };

  const updateUserList = (
    data: string,
    updateData: (newData: any[]) => void
  ) => {
    const resData = JSON.parse(data);
    updateData(resData);
  };

  const initHashTagList = (
    data: string,
    updateData: (newData: any[]) => void
  ) => {
    const resData = JSON.parse(data);
    updateData(resData);
  };

  const initBlockList = (data: string, updateData: (newData: any) => void) => {
    const resData = JSON.parse(data);
    updateData(resData);
  };

  const updateBlockList = (
    data: string,
    updateData: (newData: any) => void
  ) => {
    const resData = JSON.parse(data);
    updateData((prev: any) => {
      const existedData = prev.filter(
        (blockData: any) => blockData.hash === resData.hash
      );
      if (existedData && existedData.length !== 0) {
        const newData = prev.map((blockData: any) => {
          if (blockData.id === resData.hash) {
            return { ...blockData, status: resData.status };
          }
          return blockData;
        });
        return newData;
      }
      return [...prev, resData];
    });
  };

  const initMuteList = (data: string, updateData: (newData: any) => void) => {
    const resData = JSON.parse(data);
    updateData(resData);
  };

  const updateMuteList = (data: string, updateData: (newData: any) => void) => {
    const resData = JSON.parse(data);
    updateData((prev: any) => {
      const existedData = prev.filter(
        (muteData: any) => muteData.hash === resData.hash
      );
      if (existedData && existedData.length !== 0) {
        const newData = prev.map((muteData: any) => {
          if (muteData.id === resData.hash) {
            return { ...muteData, status: resData.status };
          }
          return muteData;
        });
        return newData;
      }
      return [...prev, resData];
    });
  };

  const initWarningList = (
    data: string,
    updateData: (newData: any) => void
  ) => {
    const resData = JSON.parse(data);
    updateData(resData);
  };
  const updateWarnList = (data: string, updateData: (newData: any) => void) => {
    const resData = JSON.parse(data);
    updateData((prev: any) => {
      const existedData = prev.filter(
        (warnData: any) => warnData.hash === resData.hash
      );
      if (existedData.length !== 0) {
        const newData = prev.map((warnData: any) => {
          if (warnData.hash === resData.hash) {
            return {
              ...warnData,
              status: resData.status,
              startTime: new Date(),
            };
          }
          return warnData;
        });
        return newData;
      }
      return [...prev, { ...resData, startTime: new Date() }];
    });
  };

  const alertReceived = (data: string, updateData: (newData: any) => void) => {
    const alert = JSON.parse(data);
    updateData(alert);
  };

  const videoUploadProgress = (
    data: any,
    updateData: (newData: any) => void
  ) => {
    updateData({ stage: 'creating', progress: Number(data) });
  };

  return {
    initBlockList,
    updateBlockList,
    initMuteList,
    updateMuteList,
    initWarningList,
    updateWarnList,
    messageLiked,
    newMessageArrived,
    messageEdited,
    messageDeleted,
    roomConnected,
    fetchChatHistory,
    alertReceived,
    updateUserList,
    initHashTagList,
    videoUploadProgress,
  };
};
