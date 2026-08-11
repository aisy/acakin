import { create } from "zustand";
import { persist } from "zustand/middleware";

type LotteryMode = "list" | "number";

// state
interface ListLotteryState {
  listLottery: string[];
  shuffleDuration: number;
  lotteryMode: LotteryMode;
  minValue: number;
  maxValue: number;
  isShuffling: boolean;
}

// list actions
interface ListLoteryActions {
  setListLottery: (newList: string[]) => void;
  removeListLottery: (listRemove: string) => void;
  setShuffleDuration: (duration: number) => void;
  setLotteryMode: (mode: LotteryMode) => void;
  setMinValue: (value: number) => void;
  setMaxValue: (value: number) => void;
  setIsShuffling: (shuffling: boolean) => void;
}

type ListLoteryStore = ListLotteryState & ListLoteryActions;

const useListLotery = create<ListLoteryStore>()(
  persist(
    (set) => ({
      listLottery: [],
      shuffleDuration: 5,
      lotteryMode: "list",
      minValue: 1,
      maxValue: 100,
      isShuffling: false,

      setListLottery: (newList: string[]) => {
        set({ listLottery: [...newList] });
      },
      removeListLottery: (listRemove: string) => {
        set((state) => {
          const newList = state.listLottery.filter(
            (value) => value !== listRemove,
          );
          return { listLottery: newList };
        });
      },
      setShuffleDuration: (duration: number) => {
        set({ shuffleDuration: duration });
      },
      setLotteryMode: (mode: LotteryMode) => {
        set({ lotteryMode: mode });
      },
      setMinValue: (value: number) => {
        set({ minValue: value });
      },
      setMaxValue: (value: number) => {
        set({ maxValue: value });
      },
      setIsShuffling: (shuffling: boolean) => {
        set({ isShuffling: shuffling });
      },
    }),
    {
      name: "listLottery",
      partialize: (state) => ({
        listLottery: state.listLottery,
        shuffleDuration: state.shuffleDuration,
        lotteryMode: state.lotteryMode,
        minValue: state.minValue,
        maxValue: state.maxValue,
      }),
    },
  ),
);

export default useListLotery;
