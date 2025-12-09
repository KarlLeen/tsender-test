"use client"

import InputField from "./ui/inputField"
import { useState, useMemo } from "react"
import { chainsToTSender, tsenderAbi, erc20Abi } from "@/constants"
import { useChainId, useConfig, useConnection, useWriteContract } from "wagmi"
import { readContract, waitForTransactionReceipt } from "@wagmi/core"
import { calculateTotal } from "@/utils"



export default function AirdorpForm() {
    const [tokenAddress, setTokenAddress] = useState("")
    const [recipientAddress, setRecipientAddress] = useState("")
    const [amount, setAmount] = useState("")
    const chainId = useChainId()
    const config = useConfig()
    const { address } = useConnection()
    const total: number = useMemo(() => calculateTotal(amount), [amount])
    const { data: hash, isPending, writeContractAsync } = useWriteContract()

    //console.log(useMemo(() => calculateTotal(amount), [amount]))

    async function getApprovedAmount(tSenderAddress: string | null) {
        if (!tSenderAddress) {
            alert("No tSender address found, please connect to a supported network")
            return 0
        }
        if (!address) {
            alert("Please connect your wallet first")
            return 0
        }
        if (!tokenAddress) {
            alert("Please enter a token address")
            return 0
        }
        // read from the chain to see if we have approved enought tokens
        const response = await readContract(config, {
            abi: erc20Abi,
            address: tokenAddress as `0x${string}`,
            functionName: "allowance",
            args: [address, tSenderAddress as `0x${string}`]
        })
        const approvedReceipt = await waitForTransactionReceipt(config, {
            hash: approvalHash
        })
        return response as number

    }

    async function handleSubmit() {
        // 1.a if already approved, move to 2
        // 1.b Approve our tsender contract to send our tokens
        // 2. Call the airdrop function on the tsender contract
        // 3 Wait for the transaction to be mined
        const tSenderAddress = chainsToTSender[chainId].tsender
        console.log("=== tSender 合约信息 ===")
        console.log("当前链 ID:", chainId)
        console.log("tSender 地址:", tSenderAddress)
        console.log("tSender ABI:", tsenderAbi)
        console.log("========================")
        const approvedAmount = await getApprovedAmount(tSenderAddress)
        console.log("已批准数量:", approvedAmount)
        if (approvedAmount < total) {
            const approvalHash = await writeContractAsync({
                abi: erc20Abi,
                address: tokenAddress as `0x${string}`,
                functionName: "approve",
                args: [tSenderAddress as `0x${string}`, total]
            })
        }
    }

    return (
        <div>
            <InputField
                label="Token Address"
                placeholder="0xfdsfhsadkf"
                value={tokenAddress}
                onChange={e => setTokenAddress(e.target.value)}
            />
            <InputField
                label="Recipient Address"
                placeholder="0xddsdlfkdsj"
                value={recipientAddress}
                onChange={e => setRecipientAddress(e.target.value)}
                large={true}
            />
            <InputField
                label="Amount"
                placeholder="1000000000000000000"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                large={true}
            />
            <button
                onClick={handleSubmit}
                className="w-full mt-6 px-6 py-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-lg rounded-xl transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-blue-500 dark:hover:bg-blue-600 dark:active:bg-blue-700"
            >
                Send Airdrop
            </button>
        </div>
    )
}