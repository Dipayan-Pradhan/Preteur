from pyteal import *

NFT_ID = Int(123456)  # NFT ASA ID
LENDER = Addr("YCDCIOPB73TF36O5G24FO2DPR3RD367CERKDIACNRCILCJNMEDNYRKLZJA")
BORROWER = Addr("XTOXQIXQFMP2V3CJFFSM2CXG2XKFSIGJRWELR4ALLRYU5H7UJIN3XHFFJQ")
DEADLINE = Int(1694899200)  # Unix timestamp

def approval_program():
    nft_check = And(
        Txn.type_enum() == TxnType.AssetTransfer,
        Txn.xfer_asset() == NFT_ID
    )

    lender_case = Txn.receiver() == LENDER

    borrower_case = And(
        Txn.receiver() == BORROWER,
        Global.group_size() == Int(2),
        Gtxn[0].type_enum() == TxnType.Payment,
        Gtxn[0].receiver() == LENDER
    )

    return Seq(
        Assert(nft_check),  # NFT must be transferred
        If(
            Global.latest_timestamp() < DEADLINE,
            Assert(borrower_case),  # borrower withdraw before deadline
            Assert(lender_case)     # lender withdraw after deadline
        ),
        Approve()
    )

def clear_program():
    return Approve()

if __name__ == "__main__":
    print(compileTeal(approval_program(), mode=Mode.Application, version=6))
