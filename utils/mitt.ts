import mitt from 'mitt';

type TEvent = {
	onCity:void;
	refreshAddress:void;
}
const emitter = mitt<TEvent>();

export default emitter;