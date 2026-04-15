import axios from 'axios';
import {
	setLoading,
	successCreatingList,
	successDeletingList,
	successFetchingLists,
	updateListTitle,
} from '../Redux/Slices/listSlice';
import { openAlert } from '../Redux/Slices/alertSlice';
import { addMembers, setActivityLoading, updateActivity, updateBackground, updateDescription } from '../Redux/Slices/boardSlice';

const listRoute = 'http://localhost:5000/list';
const boardRoute = 'http://localhost:5000/board';

// ✅ COMMON CONFIG (TOKEN)
const getConfig = () => {
	const token = localStorage.getItem("token");
	return {
		headers: {
			Authorization: `Bearer ${token}`
		}
	};
};

export const getLists = async (boardId, dispatch) => {
	dispatch(setLoading(true));
	try {
		const res = await axios.get(listRoute + '/' + boardId, getConfig());
		dispatch(successFetchingLists(res.data));
		setTimeout(() => dispatch(setLoading(false)), 300);
	} catch (error) {
		dispatch(setLoading(false));
		dispatch(openAlert({
			message: error?.response?.data?.errMessage || error.message,
			severity: 'error',
		}));
	}
};

export const activityUpdate = async (boardId, dispatch) => {
	dispatch(setActivityLoading(true));
	try {
		const res = await axios.get(boardRoute + '/' + boardId + '/activity', getConfig());
		dispatch(updateActivity(res.data));
		dispatch(setActivityLoading(false));
	} catch (error) {
		dispatch(setActivityLoading(false));
		dispatch(openAlert({
			message: error?.response?.data?.errMessage || error.message,
			severity: 'error',
		}));
	}
};

export const createList = async (title, boardId, dispatch) => {
	dispatch(setLoading(true));
	try {
		const res = await axios.post(
			listRoute + '/create',
			{ title, boardId },
			getConfig()
		);
		dispatch(successCreatingList(res.data));
		dispatch(setLoading(false));
	} catch (error) {
		dispatch(setLoading(false));
		dispatch(openAlert({
			message: error?.response?.data?.errMessage || error.message,
			severity: 'error',
		}));
	}
};

export const DeleteList = async (listId, boardId, dispatch) => {
	dispatch(setLoading(true));
	try {
		await axios.delete(listRoute + '/' + boardId + '/' + listId, getConfig());
		dispatch(successDeletingList(listId));
		dispatch(setLoading(false));
	} catch (error) {
		dispatch(setLoading(false));
		dispatch(openAlert({
			message: error?.response?.data?.errMessage || error.message,
			severity: 'error',
		}));
	}
};

export const listTitleUpdate = async (listId, boardId, title, dispatch) => {
	try {
		dispatch(updateListTitle({ listId, title }));
		await axios.put(
			listRoute + '/' + boardId + '/' + listId + '/update-title',
			{ title },
			getConfig()
		);
	} catch (error) {
		dispatch(openAlert({
			message: error?.response?.data?.errMessage || error.message,
			severity: 'error',
		}));
	}
};

export const boardDescriptionUpdate = async (boardId, description, dispatch) => {
	try {
		dispatch(updateDescription(description));
		await axios.put(
			`${boardRoute}/${boardId}/update-board-description`,
			{ description },
			getConfig()
		);
	} catch (error) {
		dispatch(openAlert({
			message: error?.response?.data?.errMessage || error.message,
			severity: 'error',
		}));
	}
};

export const boardBackgroundUpdate = async (boardId, background, isImage, dispatch) => {
	try {
		dispatch(updateBackground({ background, isImage }));
		await axios.put(
			`${boardRoute}/${boardId}/update-background`,
			{ background, isImage },
			getConfig()
		);
	} catch (error) {
		dispatch(openAlert({
			message: error?.response?.data?.errMessage || error.message,
			severity: 'error',
		}));
	}
};

export const boardMemberAdd = async (boardId, members, dispatch) => {
	try {
		const result = await axios.post(
			`${boardRoute}/${boardId}/add-member`,
			{ members },
			getConfig()
		);
		dispatch(addMembers(result.data));
		dispatch(openAlert({
			message: 'Members added successfully',
			severity: 'success',
		}));
	} catch (error) {
		dispatch(openAlert({
			message: error?.response?.data?.errMessage || error.message,
			severity: 'error',
		}));
	}
};