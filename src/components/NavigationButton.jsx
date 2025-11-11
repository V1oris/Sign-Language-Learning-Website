function NavigationButton({func, children}) {

    return (
        <>
            <button 
              className="px-2 py-1 text-black border-b-2 duration-500 border-b-white select-none hover:border-b-black font-semibold "
              onClick = {func}
            >
                {children}
            </button>
        </>
    );
}

export default NavigationButton;