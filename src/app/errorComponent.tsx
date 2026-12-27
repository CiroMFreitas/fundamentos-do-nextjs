"use client";

import { useEffect } from "react";

export const ErrorComponent = () => {
    useEffect(() => {
        throw new Error("Componente lançando um erro");
    }, []);

    return (
        <div className="min-h-[400px] flex flex-col items-center justify-center px-4">
            <p className="text-red-500">ErrorComponent</p>
        </div>
    );
};